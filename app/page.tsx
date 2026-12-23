import { buttonVariants } from "@/components/ui/button";
import {
  AccessibilityIcon,
  BotIcon,
  Building2Icon,
  ChartNoAxesCombinedIcon,
  DownloadIcon,
  GaugeIcon,
  GlobeIcon,
  MicIcon,
  PlugIcon,
  SmartphoneIcon,
  SparklesIcon,
  WebhookIcon,
} from "lucide-react";
import Link from "next/link";

const SECTIONS = [
  { title: "Install Robonito", href: "/installation", icon: DownloadIcon, text: "Set up the desktop app on Windows, macOS or Linux." },
  { title: "AI Studio", href: "/ai-studio", icon: SparklesIcon, text: "Describe what to test and let an agent build the test cases." },
  { title: "Web testing", href: "/web-testing", icon: GlobeIcon, text: "Record, edit and assert on browser journeys." },
  { title: "API testing", href: "/api-testing", icon: WebhookIcon, text: "Test HTTP, GraphQL, gRPC and messaging APIs." },
  { title: "Mobile testing", href: "/mobile-testing", icon: SmartphoneIcon, text: "Automate Android and iOS apps." },
  { title: "Voice (IVR) testing", href: "/voice-testing", icon: MicIcon, text: "Check phone menus and voice agents." },
  { title: "Agent evaluation", href: "/agentic-testing", icon: BotIcon, text: "Score AI agents, RAG pipelines and MCP tools." },
  { title: "Accessibility", href: "/accessibility", icon: AccessibilityIcon, text: "Scan your sites and track the issues found." },
  { title: "Performance", href: "/performance", icon: GaugeIcon, text: "Run load tests and find your capacity." },
  { title: "Reports", href: "/reports", icon: ChartNoAxesCombinedIcon, text: "Understand failures, risk and trends." },
  { title: "Integrations", href: "/integrations", icon: PlugIcon, text: "Connect issue trackers, CI and chat." },
  { title: "Organization and access", href: "/organization", icon: Building2Icon, text: "Manage members, roles, workspaces and billing." },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl py-14 sm:py-20">
      <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
        Robonito Documentation
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground sm:text-lg">
        Everything you need to author, run and analyze web, API, mobile, voice
        and AI agent tests with the Robonito desktop app.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/docs/quick-tour" className={buttonVariants({ size: "lg" })}>
          Take the quick tour
        </Link>
        <Link
          href="/docs/installation"
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          Install Robonito
        </Link>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SECTIONS.map(({ title, href, icon: Icon, text }) => (
          <Link
            key={href}
            href={`/docs${href}`}
            className="rounded-lg border p-5 transition-colors hover:border-primary"
          >
            <Icon className="h-5 w-5 text-primary" aria-hidden />
            <h2 className="mt-3 font-medium">{title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
