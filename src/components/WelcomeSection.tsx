import { Shield, Zap, File as FileTree, Search, Sparkles } from "lucide-react";

export function WelcomeSection() {
  const features = [
    {
      icon: <Search className="h-6 w-6 text-cyan-400" />,
      title: "AI-Powered Q&A",
      description:
        "Get expert answers to any cybersecurity question using advanced AI models",
    },
    {
      icon: <FileTree className="h-6 w-6 text-green-400" />,
      title: "Implementation Trees",
      description:
        "Generate detailed, step-by-step implementation plans for security frameworks",
    },
    {
      icon: <Shield className="h-6 w-6 text-blue-400" />,
      title: "Framework Database",
      description:
        "Comprehensive database of security frameworks, standards, and best practices",
    },
    {
      icon: <Zap className="h-6 w-6 text-purple-400" />,
      title: "Real-time Intelligence",
      description:
        "Access the latest threat intelligence and security research",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-green-400/20 blur-3xl"></div>
          <div className="relative bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Shield className="h-12 w-12 text-cyan-400" />
              <Sparkles className="h-8 w-8 text-green-400" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-green-400 bg-clip-text text-transparent mb-4">
              Cybersecurity Intelligence Platform
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">
              Your AI-powered cybersecurity consultant. Get expert answers,
              generate implementation roadmaps, and access comprehensive
              security framework guidance—all in one intelligent platform.
            </p>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:border-cyan-400/50 transition-all duration-300 group hover:scale-[1.02]"
          >
            <div className="flex items-center space-x-3 mb-4">
              {feature.icon}
              <h3 className="text-white font-semibold group-hover:text-cyan-300 transition-colors">
                {feature.title}
              </h3>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Start Tips */}
      <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
        <h3 className="text-white font-semibold mb-4 flex items-center space-x-2">
          <Zap className="h-5 w-5 text-yellow-400" />
          <span>Quick Start Tips</span>
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-cyan-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-cyan-400 text-xs font-bold">1</span>
              </div>
              <div>
                <p className="text-white text-sm font-medium">
                  Ask Security Questions
                </p>
                <p className="text-slate-400 text-xs">
                  Try: "How to implement zero trust architecture?"
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-green-400 text-xs font-bold">2</span>
              </div>
              <div>
                <p className="text-white text-sm font-medium">
                  Generate Implementation Plans
                </p>
                <p className="text-slate-400 text-xs">
                  Click "Generate Tree" for detailed roadmaps
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-blue-400 text-xs font-bold">3</span>
              </div>
              <div>
                <p className="text-white text-sm font-medium">
                  Explore Frameworks
                </p>
                <p className="text-slate-400 text-xs">
                  Browse and compare security standards
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-purple-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-purple-400 text-xs font-bold">4</span>
              </div>
              <div>
                <p className="text-white text-sm font-medium">Track Progress</p>
                <p className="text-slate-400 text-xs">
                  Update implementation status in real-time
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
