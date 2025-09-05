export interface SecurityQuestion {
  id: string;
  query: string;
  timestamp: Date;
  category: 'framework' | 'incident-response' | 'compliance' | 'threat-analysis' | 'general';
}

export interface AIResponse {
  id: string;
  questionId: string;
  answer: string;
  sources: Source[];
  confidence: number;
  timestamp: Date;
}

export interface Source {
  title: string;
  url: string;
  snippet: string;
  relevance: number;
}

export interface ImplementationNode {
  id: string;
  title: string;
  description: string;
  type: 'phase' | 'step' | 'task' | 'checkpoint';
  status: 'pending' | 'in-progress' | 'completed' | 'blocked';
  children: ImplementationNode[];
  estimatedTime?: string;
  resources?: string[];
  dependencies?: string[];
}

export interface SecurityFramework {
  id: string;
  name: string;
  description: string;
  category: string;
  complexity: 'beginner' | 'intermediate' | 'advanced';
  implementationTime: string;
  keyComponents: string[];
}

export interface QuerySuggestion {
  text: string;
  category: string;
  popularity: number;
}