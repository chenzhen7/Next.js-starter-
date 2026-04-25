import { ArrowRight, Code2, Database, Layers3, PanelLeft, Sparkles } from "lucide-react"

import { AppSidebar } from "@/components/app-sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"

const stackItems = [
  {
    title: "App Router",
    description: "One route, ready for your first real feature.",
    icon: Layers3,
  },
  {
    title: "UI System",
    description: "Shadcn-style primitives, theme support, and Tailwind tokens.",
    icon: Sparkles,
  },
  {
    title: "Data Layer",
    description: "Prisma is already installed when you need persistence.",
    icon: Database,
  },
]

export default function Home() {
  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/75">
            <SidebarTrigger />
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <PanelLeft className="size-4 text-muted-foreground" />
              <span className="truncate text-sm font-medium">
                Starter Workspace
              </span>
            </div>
            <ThemeToggle />
          </header>

        <main className="flex-1">
          <section
            id="overview"
            className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 md:px-8 lg:py-14"
          >
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-muted-foreground">
                Next.js starter template
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                A clean one-page shell with a sidebar.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
                The old product routes are gone. This project is now a small,
                dependable starting point for the next app you want to build.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button>
                  Start building
                  <ArrowRight className="size-4" />
                </Button>
                <Button variant="outline">Open docs</Button>
              </div>
            </div>

            <div
              id="stack"
              className="grid gap-3 md:grid-cols-3"
            >
              {stackItems.map((item) => (
                <article
                  key={item.title}
                  className="rounded-lg border bg-card p-4 text-card-foreground shadow-sm"
                >
                  <div className="mb-4 flex size-9 items-center justify-center rounded-md bg-secondary">
                    <item.icon className="size-4" />
                  </div>
                  <h2 className="text-sm font-semibold">{item.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            <section id="components" className="rounded-lg border bg-muted/30 p-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-base font-semibold">Template surface</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Keep this area as your first real feature screen.
                  </p>
                </div>
                <Button variant="secondary" size="sm">
                  <Code2 className="size-4" />
                  Edit page
                </Button>
              </div>
              <div
                id="settings"
                className="mt-5 grid gap-3 rounded-md border bg-background p-4 sm:grid-cols-2"
              >
                <div>
                  <p className="text-sm font-medium">Single page</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    The only app route is the home page.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium">Sidebar included</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Desktop collapse and mobile drawer behavior are preserved.
                  </p>
                </div>
              </div>
            </section>
          </section>
        </main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}
