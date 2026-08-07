import { FiCode, FiUser } from "react-icons/fi";
import MarkdownContent from "./MarkdownContent";
import SourceReference from "./SourceReference";

export default function ChatMessage({ message, onOpenSource }) {
  const isUser = message.role === "user";
  return (
    <div className={`flex gap-3 ${isUser ? "justify-end" : "justify-start border-t border-stone-100 pt-6"}`}>
      {!isUser && <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-600 text-xs text-white"><FiCode /></span>}
      <div className={`${isUser ? "max-w-[85%] rounded-2xl rounded-br-md bg-slate-950 px-4 py-2.5 text-white" : "min-w-0 flex-1"}`}>
        {!isUser && <p className="mb-2 text-[11px] font-semibold text-slate-400">DevLens</p>}
        {isUser ? <p className="whitespace-pre-wrap text-sm leading-6">{message.content}</p> : <div className="markdown"><MarkdownContent content={message.content} /></div>}
        {!isUser && message.sources?.length > 0 && (
          <div className="mt-5 border-t border-stone-100 pt-3">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Sources</p>
            <div className="grid items-start gap-2 sm:grid-cols-2">{message.sources.slice(0, 6).map((source, index) => <SourceReference key={`${source.filePath}-${index}`} source={source} onOpen={onOpenSource} />)}</div>
          </div>
        )}
      </div>
      {isUser && <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-stone-200 text-xs text-slate-500"><FiUser /></span>}
    </div>
  );
}
