import { ExternalLink, CheckCircle, Clock, BookOpen } from "lucide-react";
import type { AIResponse } from "../types";
import { Link } from "react-router-dom";
interface ResponseDisplayProps {
  response: AIResponse;
}

export function ResponseDisplay({ response }: ResponseDisplayProps) {
  const confidenceColor =
    response.confidence > 0.8
      ? "text-green-400"
      : response.confidence > 0.6
      ? "text-yellow-400"
      : "text-orange-400";

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <CheckCircle className="h-5 w-5 text-green-400" />
          <span className="text-white font-medium">AI Response</span>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div
              className={`w-2 h-2 rounded-full ${
                response.confidence > 0.8
                  ? "bg-green-400"
                  : response.confidence > 0.6
                  ? "bg-yellow-400"
                  : "bg-orange-400"
              }`}
            ></div>
            <span className={`text-sm font-medium ${confidenceColor}`}>
              {Math.round(response.confidence * 100)}% confidence
            </span>
          </div>
          <div className="flex items-center space-x-1 text-sm text-slate-400">
            <Clock className="h-4 w-4" />
            <span>{response.timestamp.toLocaleTimeString()}</span>
          </div>
        </div>
      </div>

      <div className="prose prose-invert max-w-none mb-6">
        <p className="text-slate-200 leading-relaxed text-base">
          {response.answer}
        </p>
      </div>

      {response.sources.length > 0 && (
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <BookOpen className="h-4 w-4 text-cyan-400" />
            <h3 className="text-white font-medium">Sources & References</h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {response.sources.map((source, index) => (
              <div
                key={index}
                className="bg-slate-700/50 rounded-lg p-4 border border-slate-600/50 hover:border-cyan-400/50 transition-all duration-200 group"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-white font-medium text-sm group-hover:text-cyan-300 transition-colors">
                    {source.title}
                  </h4>

                  <Link to={source.url}>
                    <ExternalLink className="h-4 w-4 text-slate-400 group-hover:text-cyan-400 transition-colors flex-shrink-0" />
                  </Link>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed mb-2">
                  {source.snippet}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                    <span className="text-xs text-green-400">
                      {Math.round(source.relevance * 100)}% relevant
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
