/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { FiPlus, FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import Button from "../components/Button";
import ConfirmModal from "../components/ConfirmModal";
import EmptyState from "../components/EmptyState";
import LoadingSpinner from "../components/LoadingSpinner";
import Navbar from "../components/Navbar";
import PageHeader from "../components/PageHeader";
import RepositoryCard from "../components/RepositoryCard";
import { useAuthValue as useAuth } from "../context/authContextValue";
import { useRepositoryValue as useRepositories } from "../context/repositoryContextValue";
import { getErrorMessage } from "../services/api";

export default function Dashboard() {
  const { user } = useAuth();
  const { repositories, loading, fetchRepositories, deleteRepository } = useRepositories();
  const [repositoryToDelete, setRepositoryToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => { fetchRepositories().catch((error) => toast.error(getErrorMessage(error, "Could not load repositories"))); }, []);
  const visibleRepositories = repositories.filter((repo) => repo.name.toLowerCase().includes(search.toLowerCase()));

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteRepository(repositoryToDelete._id);
      toast.success("Repository deleted");
      setRepositoryToDelete(null);
    } catch (error) { toast.error(getErrorMessage(error, "Delete failed")); }
    finally { setDeleting(false); }
  };

  return (
    <div className="min-h-screen bg-slate-50/60">
      <Navbar />
      <main className="page-shell py-10">
        <PageHeader eyebrow="Your workspace" title={`Welcome, ${user.name.split(" ")[0]}`} description="Import a project, explore its structure, and ask grounded questions about the code." action={<Link to="/import"><Button><FiPlus /> Import repository</Button></Link>} />
        {repositories.length > 0 && <div className="mt-8 max-w-sm"><label className="relative block"><FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search repositories" className="focus-ring w-full rounded-xl border bg-white py-2.5 pl-10 pr-4 text-sm" /></label></div>}
        <div className="mt-7">
          {loading ? <div className="flex min-h-64 items-center justify-center"><LoadingSpinner /></div> : repositories.length === 0 ? <EmptyState icon={FiPlus} title="No repositories yet" description="Upload a ZIP file or import a public GitHub repository to create your first codebase workspace." action={<Link to="/import"><Button>Import your first repository</Button></Link>} /> : visibleRepositories.length === 0 ? <EmptyState title="No repositories found" description="Try a different repository name." /> : <div className="grid items-start gap-5 sm:grid-cols-2 xl:grid-cols-3">{visibleRepositories.map((repository) => <RepositoryCard key={repository._id} repository={repository} onDelete={setRepositoryToDelete} />)}</div>}
        </div>
      </main>
      <ConfirmModal open={Boolean(repositoryToDelete)} title="Delete repository?" description={`This permanently deletes ${repositoryToDelete?.name || "this repository"}, its indexed source code, and all related chat history.`} loading={deleting} onCancel={() => setRepositoryToDelete(null)} onConfirm={confirmDelete} />
    </div>
  );
}
