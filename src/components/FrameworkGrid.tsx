import { Shield, Clock, TrendingUp } from "lucide-react";
import { securityFrameworks } from "../utils/frameworks";
import type { SecurityFramework } from "../types";

interface FrameworkGridProps {
  onFrameworkSelect: (framework: SecurityFramework) => void;
}

export function FrameworkGrid({ onFrameworkSelect }: FrameworkGridProps) {
  const complexityColors = {
    beginner: "bg-green-500/20 text-green-300 border-green-400/30",
    intermediate: "bg-yellow-500/20 text-yellow-300 border-yellow-400/30",
    advanced: "bg-red-500/20 text-red-300 border-red-400/30",
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 shadow-xl">
      <div className="flex items-center space-x-2 mb-6">
        <Shield className="h-6 w-6 text-cyan-400" />
        <h2 className="text-xl font-bold text-white">Security Frameworks</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 lg:overflow-y-auto lg:max-h-[400px]">
        {securityFrameworks.map((framework) => (
          <div
            key={framework.id}
            onClick={() => onFrameworkSelect(framework)}
            className="bg-slate-700/50 rounded-lg p-5 border border-slate-600/50 hover:border-cyan-400/50 transition-all duration-200 cursor-pointer group hover:bg-slate-700/70 hover:scale-[1.02]"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-white font-semibold group-hover:text-cyan-300 transition-colors">
                {framework.name}
              </h3>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium border ${
                  complexityColors[framework.complexity]
                }`}
              >
                {framework.complexity}
              </span>
            </div>

            <p className="text-slate-300 text-sm mb-4 leading-relaxed">
              {framework.description}
            </p>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Category:</span>
                <span className="text-cyan-300">{framework.category}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400 flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>Timeline:</span>
                </span>
                <span className="text-green-300">
                  {framework.implementationTime}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-600/50">
              <div className="flex items-center space-x-1 mb-2">
                <TrendingUp className="h-3 w-3 text-cyan-400" />
                <span className="text-xs text-cyan-300 font-medium">
                  Key Components:
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {framework.keyComponents.slice(0, 3).map((component, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-slate-600/50 text-slate-300 rounded text-xs"
                  >
                    {component}
                  </span>
                ))}
                {framework.keyComponents.length > 3 && (
                  <span className="px-2 py-1 bg-slate-600/50 text-slate-400 rounded text-xs">
                    +{framework.keyComponents.length - 3} more
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <p className="text-slate-400 text-sm">
          Click any framework to generate a detailed implementation roadmap
        </p>
      </div>
    </div>
  );
}
