import { History, MessageSquare, File as FileTree, Trash2 } from "lucide-react";
import type { SecurityQuestion } from "../types";

interface QueryHistoryProps {
  history: SecurityQuestion[];
  onQuerySelect: (query: SecurityQuestion) => void;
  onClearHistory: () => void;
}

export function QueryHistory({
  history,
  onQuerySelect,
  onClearHistory,
}: QueryHistoryProps) {
  if (history.length === 0) {
    return (
      <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-xl p-8 text-center">
        <History className="h-12 w-12 text-slate-500 mx-auto mb-4" />
        <p className="text-slate-400">
          No queries yet. Start by asking a cybersecurity question!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <History className="h-5 w-5 text-cyan-400" />
          <h2 className="text-lg font-semibold text-white">Query History</h2>
          <span className="px-2 py-1 bg-slate-700 text-slate-300 rounded-full text-xs">
            {history.length}
          </span>
        </div>
        {history.length > 0 && (
          <button
            onClick={onClearHistory}
            className="p-2 text-slate-400 hover:text-red-400 transition-colors"
            title="Clear history"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {history
          .slice()
          .reverse()
          .map((item) => (
            <div
              key={item.id}
              onClick={() => onQuerySelect(item)}
              className="p-4 bg-slate-700/50 rounded-lg border border-slate-600/50 hover:border-cyan-400/50 transition-all duration-200 cursor-pointer group hover:bg-slate-700/70"
            >
              <div className="flex items-start space-x-3">
                <div className="mt-1">
                  {item.category === "framework" ? (
                    <FileTree className="h-4 w-4 text-green-400" />
                  ) : (
                    <MessageSquare className="h-4 w-4 text-cyan-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm group-hover:text-cyan-300 transition-colors line-clamp-2">
                    {item.query}
                  </p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.category === "framework"
                          ? "bg-green-500/20 text-green-300"
                          : item.category === "incident-response"
                          ? "bg-red-500/20 text-red-300"
                          : item.category === "compliance"
                          ? "bg-blue-500/20 text-blue-300"
                          : item.category === "threat-analysis"
                          ? "bg-purple-500/20 text-purple-300"
                          : "bg-slate-500/20 text-slate-300"
                      }`}
                    >
                      {item.category}
                    </span>
                    <span className="text-slate-400 text-xs">
                      {item.timestamp.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
