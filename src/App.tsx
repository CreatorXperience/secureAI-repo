import { Header } from "./components/Header";
import { QueryInput } from "./components/QueryInput";
import { ResponseDisplay } from "./components/ResponseDisplay";
import { ImplementationTree } from "./components/ImplementationTree";
import { FrameworkGrid } from "./components/FrameworkGrid";
import { QueryHistory } from "./components/QueryHistory";
import { WelcomeSection } from "./components/WelcomeSection";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { groqService } from "./services/groqService";
import { useLocalStorage } from "./hooks/useLocalStorage";
import type {
  SecurityQuestion,
  AIResponse,
  ImplementationNode,
  SecurityFramework,
} from "./types";
import { useState } from "react";

function App() {
  const [currentResponse, setCurrentResponse] = useState<AIResponse | null>(
    null
  );
  const [currentTree, setCurrentTree] = useState<ImplementationNode | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [queryHistory, setQueryHistory] = useLocalStorage<SecurityQuestion[]>(
    "secureai_history",
    []
  );
  const [activeTab, setActiveTab] = useState<"answer" | "tree" | "frameworks">(
    "answer"
  );

  const generateQuestionId = () =>
    `q_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const generateResponseId = () =>
    `r_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  const handleQuery = async (query: string, type: "question" | "framework") => {
    setIsLoading(true);
    setCurrentResponse(null);
    setCurrentTree(null);

    const questionId = generateQuestionId();
    const newQuestion: SecurityQuestion = {
      id: questionId,
      query,
      timestamp: new Date(),
      category: type === "framework" ? "framework" : "general",
    };

    setQueryHistory((prev) => [...prev, newQuestion]);

    try {
      if (type === "framework") {
        setActiveTab("tree");
        const tree = await groqService.generateImplementationTree(query);
        setCurrentTree(tree);
      } else {
        setActiveTab("answer");
        const response = await groqService.askQuestion(query);
        const aiResponse: AIResponse = {
          id: generateResponseId(),
          questionId,
          answer: response.answer,
          sources: response.sources,
          confidence: response.confidence,
          timestamp: new Date(),
        };
        setCurrentResponse(aiResponse);
      }
    } catch (error) {
      console.error("Error processing query:", error);
      // Handle error state
    } finally {
      setIsLoading(false);
    }
  };

  const handleFrameworkSelect = async (framework: SecurityFramework) => {
    await handleQuery(`${framework.name} implementation plan`, "framework");
  };

  const handleHistorySelect = async (question: SecurityQuestion) => {
    if (question.category === "framework") {
      await handleQuery(question.query, "framework");
    } else {
      await handleQuery(question.query, "question");
    }
  };

  const clearHistory = () => {
    setQueryHistory([]);
  };

  const hasContent = currentResponse || currentTree;

  console.log("Mounting");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Query Input */}
          <QueryInput onSubmit={handleQuery} isLoading={isLoading} />

          {/* Loading State */}
          {isLoading && (
            <LoadingSpinner
              message={
                activeTab === "tree"
                  ? "Generating implementation tree..."
                  : "Analyzing security question..."
              }
            />
          )}

          {/* Content Tabs */}
          {hasContent && !isLoading && (
            <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-xl p-1">
              <div className="flex space-x-1">
                <button
                  onClick={() => setActiveTab("answer")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeTab === "answer"
                      ? "bg-cyan-500 text-white shadow-lg"
                      : "text-slate-400 hover:text-white hover:bg-slate-700/50"
                  }`}
                >
                  AI Response
                </button>
                <button
                  onClick={() => setActiveTab("tree")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeTab === "tree"
                      ? "bg-green-500 text-white shadow-lg"
                      : "text-slate-400 hover:text-white hover:bg-slate-700/50"
                  }`}
                >
                  Implementation Tree
                </button>
                <button
                  onClick={() => setActiveTab("frameworks")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeTab === "frameworks"
                      ? "bg-purple-500 text-white shadow-lg"
                      : "text-slate-400 hover:text-white hover:bg-slate-700/50"
                  }`}
                >
                  Frameworks
                </button>
              </div>
            </div>
          )}

          {/* Content Display */}
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              {!hasContent && !isLoading && <WelcomeSection />}

              {hasContent && !isLoading && (
                <>
                  {activeTab === "answer" && currentResponse && (
                    <ResponseDisplay response={currentResponse} />
                  )}
                  {activeTab === "tree" && currentTree && (
                    <ImplementationTree tree={currentTree} />
                  )}
                  {activeTab === "frameworks" && (
                    <FrameworkGrid onFrameworkSelect={handleFrameworkSelect} />
                  )}
                </>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <QueryHistory
                history={queryHistory}
                onQuerySelect={handleHistorySelect}
                onClearHistory={clearHistory}
              />

              {!hasContent && !isLoading && (
                <FrameworkGrid onFrameworkSelect={handleFrameworkSelect} />
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-3/4 left-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}

export default App;
