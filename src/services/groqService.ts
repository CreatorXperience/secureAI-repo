// Groq-powered service (OpenAI-compatible API)
// - askQuestion(query): returns { answer, sources, confidence }
// - generateImplementationTree(framework): returns a tree object
// Optional web grounding (recommended): set VITE_TAVILY_API_KEY

export interface ImplementationNode {
  id: string;
  title: string;
  description: string;
  type: "phase" | "step" | "task" | "checkpoint";
  status: "pending" | "in-progress" | "completed" | "blocked";
  children: ImplementationNode[];
  estimatedTime?: string;
  resources?: string[];
  dependencies?: string[];
}

export interface Source {
  title: string;
  url: string;
  snippet: string;
  relevance: number;
}
export class GroqService {
  private apiKey: string;
  private baseUrl = "https://api.groq.com/openai/v1";
  private model = "llama-3.3-70b-versatile"; // You can switch to any Groq-supported chat model

  // Optional: web grounding via Tavily (https://tavily.com). Provide an API key to enable.
  private tavilyKey?: string;
  private tavilySearchMaxResults = 5;

  constructor(apiKey: string, tavilyApiKey?: string) {
    this.apiKey = apiKey;
    this.tavilyKey = tavilyApiKey || (typeof import.meta !== "undefined" ? import.meta.env?.VITE_TAVILY_API_KEY : undefined);
  }

  /**
   * Main Q&A entrypoint — same shape as before.
   * Returns: { answer: string, sources: Array<{title,url,snippet,relevance}>, confidence: number }
   */
  async askQuestion(query: string): Promise<{
    answer: string;
    sources: Array<{ title: string; url: string; snippet: string; relevance: number }>;
    confidence: number;
  }> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 60_000);

    try {
      // 1) (Optional) Web grounding
      const webContext = await this.tryWebSearch(query);

      // 2) Ask Groq with JSON response format so we can keep your old return shape
      const payload = {
        model: this.model,
        temperature: 0.8,
        max_completion_tokens: 2048,
        response_format: { type: "json_object" as const },
        messages: [
          {
            role: "system",
            content:
              "You are a senior cybersecurity assistant. Be precise, cite reputable sources, and prefer official documentation (NIST, ISO, CIS, CISA, ENISA, OWASP). Output strict JSON only."
          },
          {
            role: "user",
            content: [
              `Question: ${query}`,
              webContext
                ? `\n\nGrounded web context (summaries & links):\n${JSON.stringify(webContext, null, 2)}`
                : "\n\n(No web context available; answer from your knowledge and widely accepted sources.)",
              "\n\nReturn JSON with keys: answer (string), sources (array of {title,url,snippet,relevance}), confidence (0-1)."
            ].join("")
          }
        ]
      };

      const res = await fetch(`${this.baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${this.apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(`Groq API error: ${res.status} ${res.statusText} ${txt}`);
      }

      const data = await res.json();
      console.log(data)
      const content = data?.choices?.[0]?.message?.content;

      // Defensive parsing: ensure we return the expected shape even if the model deviates.
      let parsed: any;
      try {
        parsed = JSON.parse(content);
      } catch {
        // Fallback: wrap raw text
        parsed = {
          answer: String(content ?? "").trim() || "I couldn’t parse a structured answer.",
          sources: webContext?.results ?? [],
          confidence: 0.7
        };
      }

      // Normalize return
      const answer = typeof parsed.answer === "string" ? parsed.answer : String(parsed.answer ?? "");
      const sources = Array.isArray(parsed.sources) ? parsed.sources : (webContext?.results ?? []);
      const confidence = typeof parsed.confidence === "number" ? clamp01(parsed.confidence) : 0.75;

      return { answer, sources: this.normalizeSources(sources), confidence };
    } finally {
      clearTimeout(timeout);
    }
  }

  /**
   * Generate a hierarchical implementation plan/tree for a framework or playbook.
   * Returns the same tree-like object your app already expects.
   */


  async generateImplementationTree(framework: string): Promise<ImplementationNode> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 60_000);

    try {
      const grounding = await this.tryWebSearch(`${framework} implementation official guidance NIST ISO CIS playbook`);
      const schemaHint = `
Return STRICT JSON for a tree with:
{
  "id": string,
  "title": string,
  "description": string,
  "type": "phase" | "step" | "task" | "checkpoint",
  "status": "pending" | "in-progress" | "done",
  "estimatedTime": string,
  "resources": string[],
  "children": [ ...same shape... ]
}
mention all phases with nested steps/tasks. Map to official sections when possible (e.g., NIST CSF, ISO 27001 clauses, CIS Controls).`;

      const payload = {
        model: this.model,
        temperature: 0.2,
        response_format: { type: "json_object" as const },
        messages: [
          {
            role: "system",
            content:
              "You are a cybersecurity implementation architect. Build actionable, standards-aligned plans. Output strict JSON only."
          },
          {
            role: "user",
            content: [
              `Create an implementation tree for: "${framework}".`,
              grounding
                ? `\n\nGrounded web context:\n${JSON.stringify(grounding, null, 2)}`
                : "\n\n(No web context; rely on standards-aligned best practices.)",
              "\n\n",
              schemaHint
            ].join("")
          }
        ]
      };

      const res = await fetch(`${this.baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${this.apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(`Groq API error: ${res.status} ${res.statusText} ${txt}`);
      }

      const data = await res.json();
      const content = data?.choices?.[0]?.message?.content;
      console.log(content)

      // Try to parse the JSON tree
      try {
        const tree = JSON.parse(content);
        // Light normalization to match your existing structure expectations
        return this.ensureTreeDefaults(tree, framework);
      } catch (e) {
        console.error(e)
        // Safe fallback: a tiny generic tree
        return {
          id: `${framework.toLowerCase().replace(/\s+/g, "-")}-root`,
          title: `${framework} Implementation`,
          description: `High-level implementation plan for ${framework}`,
          type: "phase",
          status: "pending",
          estimatedTime: "6-12 months",
          children: [
            {
              id: "assessment",
              title: "Assessment & Scoping",
              description: "Define scope, inventory assets, and assess current state",
              type: "phase",
              status: "pending",
              estimatedTime: "4-6 weeks",
              children: []
            }
          ]
        };
      }
    } finally {
      clearTimeout(timeout);
    }
  }

  // ---------- Helpers ----------

  private normalizeSources(sources: Source[]): Array<{ title: string; url: string; snippet: string; relevance: number }> {
    return (sources || [])
      .map((s) => ({
        title: String(s.title ?? "Source"),
        url: String(s.url ?? ""),
        snippet: String(s.snippet ?? ""),
        relevance: typeof s.relevance === "number" ? clamp01(s.relevance) : 0.8
      }))
      // Unique by URL
      .filter((s, idx, arr) => (s.url ? arr.findIndex((x) => x.url === s.url) === idx : true));
  }

  private ensureTreeDefaults(tree: any, framework: string): ImplementationNode {
    const fill = (node: ImplementationNode): any => {
      const n = {
        id: String(node?.id ?? Math.random().toString(36).slice(2)),
        title: String(node?.title ?? "Untitled"),
        description: String(node?.description ?? ""),
        type: ((): "phase" | "step" | "task" | "checkpoint" => {
          const t = String(node?.type ?? "phase").toLowerCase();
          return (["phase", "step", "task", "checkpoint"] as const).includes(t as any) ? (t as any) : "phase";
        })(),
        status: ((): "pending" | "in-progress" | "done" => {
          const s = String(node?.status ?? "pending").toLowerCase();
          return (["pending", "in-progress", "done"] as const).includes(s as any) ? (s as any) : "pending";
        })(),
        estimatedTime: String(node?.estimatedTime ?? "TBD"),
        resources: Array.isArray(node?.resources) ? node.resources.map(String) : undefined,
        children: Array.isArray(node?.children) ? node.children.map(fill) : []
      };
      return n;
    };

    const root = fill(tree);
    // Ensure minimal root info
    if (!root.title || /untitled/i.test(root.title)) {
      root.title = `${framework} Security Implementation`;
    }
    if (!root.description) {
      root.description = `Comprehensive implementation plan for ${framework}`;
    }
    return root;
  }

  /**
   * Optional: simple web search via Tavily. If no key is present, returns undefined.
   * This helps the LLM cite and reason over live docs.
   */
  private async tryWebSearch(query: string):
    Promise<{ query: string; results: Array<{ title: string; url: string; snippet: string; relevance: number }> } | undefined> {
    if (!this.tavilyKey) return undefined;
    try {
      const res = await fetch("https://api.tavily.com/search", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${this.tavilyKey}` },
        body: JSON.stringify({
          query,
          search_depth: "advanced",
          include_answer: false,
          include_domains: [],
          max_results: this.tavilySearchMaxResults
        })
      });
      if (!res.ok) return undefined;
      const data = await res.json();

      const results = (data?.results ?? []).map((r: any) => ({
        title: String(r?.title ?? "Result"),
        url: String(r?.url ?? ""),
        snippet: String(r?.content ?? r?.snippet ?? ""),
        relevance: typeof r?.score === "number" ? clamp01(r.score) : 0.8
      }));

      return { query, results };
    } catch {
      return undefined;
    }
  }
}

// Small util
function clamp01(n: number) {
  if (Number.isNaN(n)) return 0;
  return Math.max(0, Math.min(1, n));
}

// Export instance: preserves your existing usage pattern.
export const groqService = new GroqService(
  (typeof import.meta !== "undefined" ? import.meta.env?.VITE_GROQ_API_KEY : undefined) || "demo-key",
  (typeof import.meta !== "undefined" ? import.meta.env?.VITE_TAVILY_API_KEY : undefined) // optional
);
