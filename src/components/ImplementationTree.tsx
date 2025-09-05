import { useState } from "react";
import {
  ChevronRight,
  ChevronDown,
  Play,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  Copy,
} from "lucide-react";
import type { ImplementationNode } from "../types";

interface ImplementationTreeProps {
  tree: ImplementationNode;
}

interface TreeNodeProps {
  node: ImplementationNode;
  level: number;
  onStatusChange: (
    nodeId: string,
    status: ImplementationNode["status"]
  ) => void;
  onClick?: (res: Array<string> | null) => void;
}

function TreeNode({ node, level, onStatusChange }: TreeNodeProps) {
  const [isExpanded, setIsExpanded] = useState(level < 2);

  const statusIcons = {
    pending: <Clock className="h-4 w-4 text-slate-400" />,
    "in-progress": <Play className="h-4 w-4 text-yellow-400" />,
    completed: <CheckCircle className="h-4 w-4 text-green-400" />,
    blocked: <AlertCircle className="h-4 w-4 text-red-400" />,
  };

  const statusColors = {
    pending: "border-slate-600 bg-slate-800/50",
    "in-progress": "border-yellow-500/50 bg-yellow-500/10",
    completed: "border-green-500/50 bg-green-500/10",
    blocked: "border-red-500/50 bg-red-500/10",
  };

  const typeColors = {
    phase:
      "bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-400/30",
    step: "bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-blue-400/30",
    task: "bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-400/30",
    checkpoint:
      "bg-gradient-to-r from-orange-500/20 to-red-500/20 border-orange-400/30",
  };

  return (
    <div className="w-full">
      <div
        className={`rounded-lg border ${statusColors[node.status]} ${
          typeColors[node.type]
        } p-4 mb-3 transition-all duration-200 hover:scale-[1.02]`}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            {node.children.length > 0 && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="mt-1 text-slate-400 hover:text-white transition-colors"
              >
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </button>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="text-white font-medium">{node.title}</h3>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    node.type === "phase"
                      ? "bg-purple-500/20 text-purple-300"
                      : node.type === "step"
                      ? "bg-blue-500/20 text-blue-300"
                      : node.type === "task"
                      ? "bg-green-500/20 text-green-300"
                      : "bg-orange-500/20 text-orange-300"
                  }`}
                >
                  {node.type}
                </span>
              </div>
              <p className="text-slate-300 text-sm mb-3">{node.description}</p>

              <div className="flex items-center flex-wrap gap-4 text-sm">
                {node.estimatedTime && (
                  <div className="flex items-center space-x-1 text-slate-400">
                    <Clock className="h-3 w-3" />
                    <span>{node.estimatedTime}</span>
                  </div>
                )}
                {node.resources && (
                  <div className="text-cyan-300">
                    {node.resources.length} resource(s)
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2 ml-4">
            {statusIcons[node.status]}
            <select
              value={node.status}
              onChange={(e) =>
                onStatusChange(
                  node.id,
                  e.target.value as ImplementationNode["status"]
                )
              }
              className="bg-slate-700 border border-slate-600 rounded px-2 py-1 text-sm text-white focus:outline-none focus:border-cyan-400"
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>
        </div>
      </div>

      {isExpanded && node.children.length > 0 && (
        <div className="ml-6 border-l-2 border-slate-700/50 pl-4">
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              level={level + 1}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function ImplementationTree({ tree }: ImplementationTreeProps) {
  const [treeData, setTreeData] = useState<ImplementationNode>(tree);

  const handleStatusChange = (
    nodeId: string,
    newStatus: ImplementationNode["status"]
  ) => {
    const updateNodeStatus = (node: ImplementationNode): ImplementationNode => {
      if (node.id === nodeId) {
        return { ...node, status: newStatus };
      }
      return {
        ...node,
        children: node.children.map(updateNodeStatus),
      };
    };
    setTreeData(updateNodeStatus(treeData));
  };

  const exportTree = () => {
    const dataStr = JSON.stringify(treeData, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${treeData.title.replace(
      /\s+/g,
      "_"
    )}_implementation.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const copyTree = async () => {
    const treeText = JSON.stringify(treeData, null, 2);
    await navigator.clipboard.writeText(treeText);
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">
            Implementation Roadmap
          </h2>
          <p className="text-slate-400 text-sm">
            Interactive step-by-step implementation plan
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={copyTree}
            className="p-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
            title="Copy to clipboard"
          >
            <Copy className="h-4 w-4" />
          </button>
          <button
            onClick={exportTree}
            className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-lg transition-all duration-200"
            title="Export as JSON"
          >
            <Download className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <TreeNode
          node={treeData}
          level={0}
          onStatusChange={handleStatusChange}
        />
      </div>

      <div className="mt-6 pt-4 border-t border-slate-700/50">
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>Progress tracking enabled • Updates saved locally</span>
          <span>Use status dropdowns to track implementation progress</span>
        </div>
      </div>
    </div>
  );
}
