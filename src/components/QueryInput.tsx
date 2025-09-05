import React, { useState } from 'react';
import { Search, Sparkles, ArrowRight } from 'lucide-react';
import { querySuggestions } from '../utils/frameworks';

interface QueryInputProps {
  onSubmit: (query: string, type: 'question' | 'framework') => void;
  isLoading: boolean;
}

export function QueryInput({ onSubmit, isLoading }: QueryInputProps) {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSubmit(query.trim(), 'question');
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    setShowSuggestions(false);
    onSubmit(suggestion, 'question');
  };

  const handleFrameworkRequest = () => {
    if (query.trim()) {
      onSubmit(query.trim(), 'framework');
      setShowSuggestions(false);
    }
  };

  return (
    <div className="relative max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-green-400/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
          <div className="relative bg-slate-800/90 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center space-x-3 mb-4">
              <Search className="h-6 w-6 text-cyan-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Ask any cybersecurity question or request a framework implementation..."
                className="flex-1 bg-transparent text-white placeholder-slate-400 focus:outline-none text-lg"
                disabled={isLoading}
              />
              <Sparkles className="h-5 w-5 text-green-400 animate-pulse" />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-sm text-slate-400">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Powered by Groq AI</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={handleFrameworkRequest}
                  disabled={isLoading || !query.trim()}
                  className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:from-green-600 hover:to-emerald-600 transition-all duration-200 transform hover:scale-105"
                >
                  Generate Tree
                </button>
                <button
                  type="submit"
                  disabled={isLoading || !query.trim()}
                  className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:from-cyan-600 hover:to-blue-600 transition-all duration-200 transform hover:scale-105 flex items-center space-x-2"
                >
                  <span>{isLoading ? 'Thinking...' : 'Ask AI'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>

      {showSuggestions && (
        <div className="absolute top-full mt-2 w-full bg-slate-800/95 backdrop-blur-sm border border-slate-700/50 rounded-xl shadow-2xl z-40 max-h-80 overflow-y-auto">
          <div className="p-4">
            <p className="text-sm text-slate-400 mb-3">Popular queries:</p>
            <div className="space-y-2">
              {querySuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full text-left p-3 rounded-lg bg-slate-700/50 hover:bg-slate-700 text-slate-300 hover:text-white transition-all duration-200 text-sm"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}