import { FiCode, FiUser } from "react-icons/fi";
import MarkdownContent from "./MarkdownContent";
import SourceReference from "./SourceReference";

export default function ChatMessage({ message, onOpenSource }) {
  const isUser = message.role === "user";
  return (
    <div className={`flex items-start gap-2.5 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-600 text-xs text-white shadow-[0_4px_10px_-6px_rgba(234,88,12,.8)]"><FiCode /></span>}
      <div className={`${isUser ? "max-w-[85%] rounded-2xl rounded-br-md border border-orange-200 bg-white px-4 py-3 text-slate-800 shadow-[0_5px_14px_-12px_rgba(234,88,12,.4)]" : "min-w-0 flex-1 rounded-2xl rounded-tl-md border border-orange-100 bg-white px-4 py-4"}`}>
        {!isUser && <p className="mb-2.5 text-[11px] font-semibold text-orange-600">DevLens</p>}
        {isUser ? <p className="whitespace-pre-wrap text-sm leading-6">{message.content}</p> : <div className="markdown"><MarkdownContent content={message.content} /></div>}
        {!isUser && message.sources?.length > 0 && (
          <div className="mt-5 border-t border-stone-100 pt-3">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Sources</p>
            <div className="grid items-start gap-2 sm:grid-cols-2">{message.sources.slice(0, 6).map((source, index) => <SourceReference key={`${source.filePath}-${index}`} source={source} onOpen={onOpenSource} />)}</div>
          </div>
        )}
      </div>
      {isUser && <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-orange-100 bg-orange-50 text-xs text-orange-600"><FiUser /></span>}
    </div>
  );
}
