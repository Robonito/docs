// for page navigation & to sort on leftbar

export type EachRoute = {
  title: string;
  href: string;
  noLink?: true;
  group?: string;
  items?: EachRoute[];
};

export const ROUTES: EachRoute[] = [
  // Getting Started
  {
    group: "Getting Started",
    title: "Installation",
    href: "/installation",
    items: [
      { title: "Windows", href: "/window" },
      { title: "macOS", href: "/mac" },
      { title: "Linux", href: "/linux" },
    ],
  },
  {
    group: "Getting Started",
    title: "Quick Tour",
    href: "/quick-tour",
  },
  {
    group: "Getting Started",
    title: "Core Concepts",
    href: "/core-concepts",
  },
  {
    group: "Getting Started",
    title: "Dashboard",
    href: "/dashboard",
  },
  // Organization & Access
  {
    group: "Organization & Access",
    title: "Organization",
    href: "/organization",
    items: [
      { title: "Members", href: "/members" },
      { title: "Roles & Permissions", href: "/roles-permissions" },
      { title: "Billing & Usage", href: "/billing" },
    ],
  },
  {
    group: "Organization & Access",
    title: "Workspaces",
    href: "/workspace",
  },
  {
    group: "Organization & Access",
    title: "Teams & Collaboration",
    href: "/teams",
  },
  // AI Studio
  {
    group: "AI Studio",
    title: "AI Studio",
    href: "/ai-studio",
    items: [
      { title: "Quick start", href: "/quick-start" },
      { title: "Concepts", href: "/concepts" },
      { title: "Choose an agent mode", href: "/agent-modes" },
      { title: "Test as a persona", href: "/personas" },
      { title: "Human-in-the-loop", href: "/human-in-the-loop" },
      { title: "Testing focus", href: "/testing-focus" },
      { title: "Configure provider & model", href: "/provider-models" },
      { title: "Thread history", href: "/thread-history" },
      { title: "Reference", href: "/reference" },
      { title: "CLI and API", href: "/cli-api" },
    ],
  },
  // Agent & LLM Evaluation
  {
    group: "Agent & LLM Evaluation",
    title: "Agent Evals",
    href: "/agentic-testing",
    items: [
      { title: "Connect an agent", href: "/connect-an-agent" },
      { title: "Datasets & simulated users", href: "/datasets" },
      { title: "Metrics & judges", href: "/metrics-judges" },
      { title: "Results dashboard", href: "/results-dashboard" },
      { title: "Error discovery & review", href: "/error-discovery" },
      { title: "MCP Testing", href: "/mcp-testing" },
      { title: "RAG Evaluation", href: "/rag-evaluation" },
      { title: "Telemetry", href: "/telemetry" },
    ],
  },
  {
    group: "Agent & LLM Evaluation",
    title: "Red Team Arena",
    href: "/red-team-arena",
  },
  // Test Authoring
  {
    group: "Test Authoring",
    title: "Test Cases",
    href: "/test-case",
    items: [
      { title: "Control flow", href: "/control-flow" },
      { title: "Generate code", href: "/code-generation" },
    ],
  },
  {
    group: "Test Authoring",
    title: "Test Suites",
    href: "/suites",
  },
  {
    group: "Test Authoring",
    title: "Web Testing",
    href: "/web-testing",
    items: [
      { title: "Create a web test", href: "/create-web-test" },
      { title: "Edit a web test", href: "/edit-web-test" },
      { title: "Recording", href: "/recording" },
      { title: "Record & playback", href: "/record-test-case/record-playback" },
      { title: "AI recording", href: "/record-test-case/ai-recording" },
      { title: "Recording variables", href: "/recording-variables" },
      { title: "Manual assertions", href: "/assertions/manual" },
      { title: "AI-generated assertions", href: "/assertions/ai-generated" },
      { title: "Saved logins", href: "/saved-logins" },
      { title: "Execution flow", href: "/execution-flow" },
      { title: "Self-healing locators", href: "/self-healing" },
    ],
  },
  {
    group: "Test Authoring",
    title: "API Testing",
    href: "/api-testing",
    items: [
      { title: "Create an API test", href: "/create-api-testcase" },
      { title: "Configure an endpoint", href: "/configure-api-endpoint" },
      { title: "Authentication & TLS", href: "/authentication" },
      { title: "GraphQL", href: "/graphql" },
      { title: "gRPC", href: "/grpc" },
      { title: "WebSocket, MQTT & messaging", href: "/messaging" },
      { title: "Variables in API tests", href: "/variables-in-api" },
      { title: "Assertions", href: "/assertions" },
      { title: "Chaining & AI workflows", href: "/chaining" },
      { title: "Import collections & specs", href: "/import-collections" },
      { title: "Build tests from traffic", href: "/traffic-capture" },
      { title: "Test data & negative checks", href: "/test-data" },
      { title: "API drift", href: "/api-drift" },
      { title: "Failure diagnosis", href: "/failure-diagnosis" },
      { title: "Execution report", href: "/execution-report" },
    ],
  },
  {
    group: "Test Authoring",
    title: "Mobile Testing",
    href: "/mobile-testing",
    items: [
      { title: "Android", href: "/android-testing" },
      { title: "iOS", href: "/ios-setup" },
      { title: "Create a mobile test", href: "/create-mobile-testcase" },
      { title: "Recording", href: "/recording" },
      { title: "Mobile assertions", href: "/assertions" },
    ],
  },
  {
    group: "Test Authoring",
    title: "Voice (IVR) Testing",
    href: "/voice-testing",
    items: [
      { title: "Connections & settings", href: "/connections" },
      { title: "Author with chat", href: "/authoring" },
      { title: "Voice load testing", href: "/load-testing" },
    ],
  },
  {
    group: "Test Authoring",
    title: "Accessibility",
    href: "/accessibility",
  },
  // Test Building Blocks
  {
    group: "Test Building Blocks",
    title: "Assertions",
    href: "/assertions",
    items: [
      { title: "Smart assertion", href: "/smart-assertion" },
      { title: "Page assertion", href: "/page-assertion" },
      { title: "Text assertion", href: "/text-assertion" },
      { title: "UI assertion", href: "/ui-assertion" },
      { title: "Custom assertion", href: "/custom-assertion" },
    ],
  },
  {
    group: "Test Building Blocks",
    title: "Variables",
    href: "/variables",
    items: [
      { title: "Global variables", href: "/global-variables" },
      { title: "Fake data generation", href: "/fake-data-generation" },
    ],
  },
  {
    group: "Test Building Blocks",
    title: "Reusable Test Cases",
    href: "/reusable-test-cases",
  },
  {
    group: "Test Building Blocks",
    title: "Data Sources",
    href: "/data-source",
    items: [
      { title: "Upload a data source", href: "/upload-data-source" },
      { title: "Apply a data source", href: "/apply-data-source" },
      { title: "Configure a test case", href: "/configure-test-case" },
    ],
  },
  {
    group: "Test Building Blocks",
    title: "Resources",
    href: "/resources",
  },
  {
    group: "Test Building Blocks",
    title: "Tags",
    href: "/tags",
  },
  // Run & Analyze
  {
    group: "Run & Analyze",
    title: "Executions",
    href: "/executions",
    items: [
      { title: "Local", href: "/local" },
      { title: "Cloud", href: "/cloud" },
      { title: "Parallel execution", href: "/parallelization" },
    ],
  },
  {
    group: "Run & Analyze",
    title: "Schedules",
    href: "/schedules",
  },
  {
    group: "Run & Analyze",
    title: "Performance",
    href: "/performance",
    items: [
      { title: "Load profile", href: "/load-profile" },
      { title: "Performance monitor", href: "/monitor" },
      { title: "Capacity search", href: "/capacity-search" },
      { title: "Performance assistant", href: "/assistant" },
      { title: "Run history & findings", href: "/run-history" },
    ],
  },
  {
    group: "Run & Analyze",
    title: "Reports",
    href: "/reports",
    items: [
      { title: "Execution overview", href: "/execution-overview" },
      { title: "Risk analysis", href: "/risk-analysis" },
      { title: "Log analysis", href: "/log-analysis" },
      { title: "Organization reporting", href: "/organization-reporting" },
    ],
  },
  // AI Clients (MCP)
  {
    group: "AI Clients (MCP)",
    title: "Use Robonito from AI clients",
    href: "/mcp",
    items: [
      { title: "Connect an AI client", href: "/connect" },
      { title: "Sign in and permissions", href: "/sign-in" },
      { title: "What you can do", href: "/use" },
      { title: "Run and write tests on your computer", href: "/your-computer" },
      { title: "Manage connected apps", href: "/manage-access" },
      { title: "Use Robonito in CI", href: "/ci" },
      { title: "Tools reference", href: "/tools" },
      { title: "Troubleshooting", href: "/troubleshooting" },
    ],
  },
  // Integrations & Setup
  {
    group: "Integrations & Setup",
    title: "Integrations",
    href: "/integrations",
    items: [
      { title: "Jira", href: "/jira" },
      { title: "Linear", href: "/linear" },
      { title: "Asana", href: "/asana" },
      { title: "TestRail", href: "/testrail" },
      { title: "Zephyr", href: "/zephyr" },
      { title: "Xray", href: "/xray" },
      { title: "GitHub", href: "/github" },
      { title: "Jenkins", href: "/jenkins" },
      { title: "CircleCI", href: "/circleci" },
      { title: "Figma", href: "/figma" },
      { title: "OpenTelemetry", href: "/opentelemetry" },
      { title: "Email", href: "/email" },
      { title: "Authenticator apps", href: "/authenticator-apps" },
      { title: "Slack", href: "/slack" },
      { title: "Microsoft Teams", href: "/microsoft-teams" },
      { title: "Google Chat", href: "/google-chat" },
    ],
  },
  {
    group: "Integrations & Setup",
    title: "Environments",
    href: "/environment-manager",
    items: [
      { title: "User settings", href: "/user-settings" },
      { title: "Browsers", href: "/browsers" },
      { title: "Mobile setup", href: "/mobile-setup" },
    ],
  },
  // Help
  {
    group: "Help",
    title: "Troubleshooting",
    href: "/troubleshooting",
  },
  {
    group: "Help",
    title: "Glossary",
    href: "/glossary",
  },
];

type Page = { title: string; href: string };

function joinPaths(parent: string, child: string) {
  if (parent.endsWith("/")) {
    parent = parent.slice(0, -1);
  }
  if (!child.startsWith("/")) {
    child = "/" + child;
  }
  return parent + child;
}

function getRecurrsiveAllLinks(node: EachRoute) {
  const ans: Page[] = [];
  if (!node.noLink) {
    ans.push({ title: node.title, href: node.href });
  }
  node.items?.forEach((subNode) => {
    const temp = { ...subNode, href: joinPaths(node.href, subNode.href) };
    ans.push(...getRecurrsiveAllLinks(temp));
  });
  return ans;
}

export const page_routes = ROUTES.map((it) => getRecurrsiveAllLinks(it)).flat();
