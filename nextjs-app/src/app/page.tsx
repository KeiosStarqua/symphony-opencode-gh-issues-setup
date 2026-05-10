import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const features = [
  "Autonomous Agent Execution",
  "GitHub Integration",
  "Concurrent Agent Management",
  "Workspace Isolation",
  "Retry Logic",
  "Progress Tracking",
];

const steps = [
  { name: "Poll", description: "Symphony polls your GitHub Project for issues in active states" },
  { name: "Claim", description: "Issues are claimed and assigned isolated workspaces" },
  { name: "Run", description: "Coding agents execute the work autonomously" },
  { name: "Complete", description: "Agents submit proof of work (PRs, CI status)" },
  { name: "Manage", description: "Team leads review and accept completed work" },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-4xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-8 text-center sm:items-start sm:text-left">
          <h1 className="text-4xl font-bold tracking-tight text-black dark:text-zinc-50">
            Symphony
          </h1>
          <p className="max-w-2xl text-xl leading-8 text-zinc-600 dark:text-zinc-400">
            Symphony turns project work into isolated, autonomous implementation runs,
            allowing teams to manage work instead of supervising coding agents.
          </p>
        </div>

        <Separator className="my-8 w-full max-w-2xl" />

        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle>Features</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature} className="flex items-start gap-3">
                <span className="text-emerald-500">&#10003;</span>
                {feature}
              </div>
            ))}
          </CardContent>
        </Card>

        <Separator className="my-8 w-full max-w-2xl" />

        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle>How It Works</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {steps.map((step, index) => (
              <div key={step.name} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-sm font-medium text-white">
                  {index + 1}
                </span>
                <span>
                  <strong>{step.name}:</strong> {step.description}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Separator className="my-8 w-full max-w-2xl" />

        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <Button asChild variant="default" size="lg">
            <Link href="/sessions">
              Explore the Course →
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                className="dark:invert"
                src="/globe.svg"
                alt="GitHub"
                width={16}
                height={16}
              />
              View on GitHub
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a
              href="https://openai.com/index/harness-engineering/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Learn More
            </a>
          </Button>
        </div>
      </main>
    </div>
  );
}