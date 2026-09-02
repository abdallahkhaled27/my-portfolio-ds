export type Project = {
  number: string;
  slug: string;
  title: string;
  description: string;
  overview: string;
  problem: string;
  implementation: string[];
  technologies: string[];
  workflow: { title: string; description: string }[];
  features: string[];
  challenges: { title: string; description: string }[];
  githubUrl: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "airline-graph-rag-assistant",
    title: "Airline Graph-RAG Assistant",
    description: "A grounded airline analytics assistant built around survey data, a Neo4j knowledge graph, and optional semantic retrieval.",
    overview: "This Streamlit application turns airline survey records into a Neo4j knowledge graph and provides a conversational interface for exploring delays, satisfaction, routes, fleets, passenger classes, and other survey dimensions.",
    problem: "Airline survey data contains connected information about passengers, journeys, flights, and airports. The project makes those relationships easier to explore through natural-language questions while keeping answers tied to graph query results.",
    implementation: [
      "Built the CSV validation and normalization pipeline, including derived satisfaction scores and batched Neo4j imports.",
      "Modeled passengers, journeys, flights, and airports as graph entities with explicit relationships and uniqueness constraints.",
      "Implemented deterministic intent classification, entity extraction, and parameterized Cypher retrieval for supported airline questions.",
      "Added optional SentenceTransformer or OpenAI embeddings, local cache invalidation, and OpenAI or Hugging Face answer generation.",
      "Created the Streamlit interface, safe configuration handling, retrieval-only fallback, and pure-function tests.",
    ],
    technologies: ["Python", "Streamlit", "Neo4j", "Cypher", "NumPy", "SentenceTransformers", "OpenAI API", "Hugging Face Inference API"],
    workflow: [
      { title: "Build the graph", description: "The importer validates the bundled airline survey CSV, calculates derived scores, and upserts connected Passenger, Journey, Flight, and Airport nodes into Neo4j." },
      { title: "Understand the question", description: "Rule-based classification identifies supported intents such as delay insights, route rankings, satisfaction, fleet analysis, and feedback lookup. Entity extraction identifies routes, flight numbers, classes, fleets, loyalty levels, and other filters." },
      { title: "Retrieve evidence", description: "The selected retrieval path runs parameterized Cypher queries. Unmatched questions can use semantic similarity over graph-derived text through local SentenceTransformer embeddings or OpenAI embeddings." },
      { title: "Present the answer", description: "Results can be passed to an optional external model for a natural-language response. If no model is selected, the application formats a grounded retrieval-only answer from the graph results." },
    ],
    features: [
      "Graph-backed airline survey analytics",
      "Deterministic intent and entity extraction",
      "Structured Cypher and semantic retrieval modes",
      "Optional OpenAI and Hugging Face generation",
      "Retrieval-only mode without an external LLM",
      "Embedding cache invalidation when data or models change",
      "Connection, configuration, and query diagnostics in the UI",
    ],
    challenges: [
      { title: "Preserving graph identity", description: "A flight is identified by flight number, fleet, origin, and destination so records for distinct routes are not collapsed into one node." },
      { title: "Keeping answers grounded", description: "The application separates retrieval from generation and retains a retrieval-only path that answers directly from Neo4j results when an external model is not configured." },
      { title: "Supporting multiple retrieval providers", description: "The semantic layer supports local and hosted embedding options while caching vectors against both the model choice and retrieved flight data." },
    ],
    githubUrl: "https://github.com/abdallahkhaled27/Flights-Rag-System",
  },
  {
    number: "02",
    slug: "football-ai-assistant",
    title: "Football AI Assistant",
    description: "A full-stack football analysis interface that combines structured prompting with live context for time-sensitive questions.",
    overview: "Football Brain is a web application for asking questions about tactics, players, matches, and comparisons. A Next.js interface sends questions to a NestJS API, which generates focused football analysis through the OpenAI Responses API.",
    problem: "Football questions often mix timeless tactical analysis with facts that change quickly. The application handles both while avoiding unsupported current claims when live information cannot be verified.",
    implementation: [
      "Built the Next.js question-and-answer interface with loading, validation, API error, and response states.",
      "Created the NestJS football-chat endpoint and service layer around the OpenAI Responses API.",
      "Wrote the football-analysis system instructions to emphasize tactical precision and distinguish facts from analysis.",
      "Implemented freshness detection for questions about recent matches, injuries, transfers, form, lineups, and current statistics.",
      "Added conditional web search for time-sensitive questions, source-aware context injection, failure disclosure, CORS configuration, and unit tests for freshness detection.",
    ],
    technologies: ["TypeScript", "Next.js", "React", "NestJS", "OpenAI Responses API", "Turborepo", "pnpm", "Jest"],
    workflow: [
      { title: "Ask a question", description: "The Next.js client validates the input and sends it to the NestJS /ai/football-chat endpoint." },
      { title: "Check freshness", description: "The API tests the question against football-specific freshness patterns to decide whether current information is required." },
      { title: "Retrieve live context", description: "For time-sensitive questions, the backend requests a compact factual briefing through the OpenAI web-search tool. Timeless tactical questions skip that extra lookup." },
      { title: "Generate the analysis", description: "The service combines the current date, any verified live context, the user question, and football-specific instructions before returning the answer to the interface." },
    ],
    features: [
      "Football-focused conversational analysis",
      "Conditional live search for current questions",
      "Tactical guidance covering formations, roles, pressing, buildup, transitions, and adjustments",
      "Explicit separation of verified facts from analysis",
      "Clear disclosure when current information cannot be verified",
      "Client-side loading and error handling",
      "Tested freshness classification",
    ],
    challenges: [
      { title: "Knowing when knowledge may be stale", description: "A dedicated classifier detects language about current form, fixtures, injuries, transfers, statistics, and other time-sensitive topics before generating an answer." },
      { title: "Failing safely when search is unavailable", description: "If live context is required but retrieval fails, the model is instructed to disclose that limitation instead of guessing current facts." },
      { title: "Keeping analysis specific", description: "The system prompt explicitly asks for relevant tactical concepts and direct answers while avoiding generic biographies and unsupported statistics." },
    ],
    githubUrl: "https://github.com/abdallahkhaled27/Simple-Football-AI",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
