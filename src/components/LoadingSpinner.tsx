import { Brain } from "lucide-react";

interface LoadingSpinnerProps {
  message?: string;
}

export function LoadingSpinner({
  message = "AI is thinking...",
}: LoadingSpinnerProps) {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-8 shadow-xl">
      <div className="flex flex-col items-center justify-center space-y-6">
        <div className="relative">
          <div className="absolute inset-0 animate-ping">
            <div className="w-16 h-16 border-4 border-cyan-400/30 rounded-full"></div>
          </div>
          <div className="relative w-16 h-16 border-4 border-cyan-400 rounded-full animate-spin border-t-transparent">
            <div className="absolute inset-2 flex items-center justify-center">
              <Brain className="h-6 w-6 text-cyan-400" />
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-white font-medium mb-2">{message}</p>
          <p className="text-slate-400 text-sm">
            Analyzing security patterns and best practices
          </p>
        </div>

        <div className="flex items-center space-x-8 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-300">Threat Intelligence</span>
          </div>
          <div className="flex items-center space-x-2">
            <div
              className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"
              style={{ animationDelay: "0.5s" }}
            ></div>
            <span className="text-blue-300">Framework Analysis</span>
          </div>
          <div className="flex items-center space-x-2">
            <div
              className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"
              style={{ animationDelay: "1s" }}
            ></div>
            <span className="text-purple-300">Best Practices</span>
          </div>
        </div>
      </div>
    </div>
  );
}
