import LoadingSpinner from "./LoadingSpinner";

export default function Button({ children, variant = "primary", loading = false, className = "", ...props }) {
  const styles = {
    primary: "bg-orange-600 text-white hover:bg-orange-700",
    secondary: "border border-stone-200 bg-white text-slate-700 hover:border-stone-300 hover:bg-stone-50",
    danger: "bg-red-600 text-white hover:bg-red-700",
    ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${styles[variant]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading && <LoadingSpinner size="small" light={variant === "primary" || variant === "danger"} />}
      {children}
    </button>
  );
}
