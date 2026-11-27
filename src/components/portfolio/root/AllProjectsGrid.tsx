import React from "react";

export function AllProjectsGrid() {
  return (
    <div className="relative z-1 -mt-px border-x border-t border-line bg-card max-md:border-x-0">
      <div className="grid grid-cols-1 gap-px border-b border-line bg-line sm:grid-cols-2">
        {/* Project 1: Axon Studio */}
        <div id="project-axon" className="group flex flex-col gap-2 bg-background p-3 transition-[background-color] duration-200 ease-out hover:bg-accent-muted sm:col-span-2">
          <a
            className="flex h-full flex-col gap-2 rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            href="https://github.com/FidelCristopher/axon"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="relative flex aspect-[21/9] w-full items-center justify-center overflow-hidden rounded-lg border border-line bg-gradient-to-br from-zinc-950 via-slate-950 to-zinc-900 select-none">
              <div className="relative z-10 flex size-28 items-center justify-center p-3 rounded-2xl bg-black/70 border border-white/10 shadow-2xl transition-transform duration-500 ease-out group-hover:scale-105">
                <img alt="Axon Studio Logo" src="/projects/axon/logo.png" className="size-full object-contain drop-shadow-xl" />
              </div>
            </div>
            <div className="flex flex-col gap-2 p-2">
              <div className="flex items-start justify-between gap-3">
                <p className="text-lg leading-snug font-medium text-balance">Axon Studio – Neural Synapse Workspace for Multi-Agent Orchestration</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path>
                </svg>
              </div>
              <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
                Event-driven desktop studio replacing traditional tiling terminal emulators with a dynamic, biological neural network canvas. Coordinates specialized coding agents with zero-idle token guarantee, central brain hub, and on-demand floating peek terminals powered by xterm.js.
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">2026</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Tauri v2</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Rust</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">React 19</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">TypeScript</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">@xyflow/react</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">xterm.js</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Zustand</span>
              </div>
            </div>
          </a>
        </div>

        {/* Project 2: AMORA */}
        <div id="project-amora" className="group flex flex-col gap-2 bg-background p-3 transition-[background-color] duration-200 ease-out hover:bg-accent-muted">
          <a
            className="flex h-full flex-col gap-2 rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            href="https://github.com/FidelCristopher/AMORA"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-lg border border-line bg-zinc-950 select-none">
              <div className="relative z-10 flex size-28 items-center justify-center p-3 rounded-2xl bg-black/60 border border-white/10 shadow-2xl transition-transform duration-500 ease-out group-hover:scale-105">
                <img alt="AMORA Logo" src="/projects/amora/logo.png" className="size-full object-contain drop-shadow-lg" />
              </div>
            </div>
            <div className="flex flex-col gap-2 p-2">
              <div className="flex items-start justify-between gap-3">
                <p className="text-lg leading-snug font-medium text-balance">AMORA – AI-Powered Pregnancy Fitness App</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path>
                </svg>
              </div>
              <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
                AI-powered pregnancy fitness mobile app that detects movement in real-time via smartphone camera and provides instant correction if a movement is deemed unsafe based on ACOG and Mayo Clinic clinical guidelines.
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">2026</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">1D-CNN</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Computer Vision</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">LLM</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Python</span>
              </div>
            </div>
          </a>
        </div>

        {/* Project 2: HaloHanzi */}
        <div id="project-halohanzi" className="group flex flex-col gap-2 bg-background p-3 transition-[background-color] duration-200 ease-out hover:bg-accent-muted">
          <a
            className="flex h-full flex-col gap-2 rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            href="https://github.com/FidelCristopher/halohanzi"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-lg border border-line bg-zinc-950 select-none">
              <img
                alt="HaloHanzi Mandarin Learning App"
                src="/projects/halohanzi/logo.jpeg"
                className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col gap-2 p-2">
              <div className="flex items-start justify-between gap-3">
                <p className="text-lg leading-snug font-medium text-balance">HaloHanzi – Story-Driven Mandarin Chinese Learning App</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path>
                </svg>
              </div>
              <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
                Intuitive, story-driven Mandarin Chinese learning application for Android built with Jetpack Compose (Material3), Kotlin 2.2, and native offline Text-to-Speech (TTS). Features interactive graded readers (HSK 1 - HSK 2+), instant tap-to-translate dictionary, Ruby Pinyin toggles, sentence-by-sentence karaoke narration, and interactive sentence builders.
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">2026</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Android</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Kotlin 2.2</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Jetpack Compose</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Native TTS</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">HSK 1-2+</span>
              </div>
            </div>
          </a>
        </div>

        {/* Project 3: AutoCast */}
        <div id="project-autocast" className="group flex flex-col gap-2 bg-background p-3 transition-[background-color] duration-200 ease-out hover:bg-accent-muted">
          <a
            className="flex h-full flex-col gap-2 rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            href="https://github.com/FidelCristopher/AutoCast"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-lg border border-line bg-zinc-950 select-none">
              <img
                alt="AutoCast Automation Desktop App"
                src="/projects/autocast/logo.jpeg"
                className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col gap-2 p-2">
              <div className="flex items-start justify-between gap-3">
                <p className="text-lg leading-snug font-medium text-balance">AutoCast – Autonomous Video Pipeline &amp; YouTube Publication Desktop App</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path>
                </svg>
              </div>
              <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
                Automated desktop application for streamlined narrative storytelling, dynamic code-to-video synthesis via Remotion (React 19), headless Playwright workflows, and automated YouTube Data API v3 scheduling. Supports multi-provider script generation including Pi Agent (Gemini 3.8 Flash), OpenAI-compatible local LLMs (Ollama / LiteLLM), and official Google Gemini API.
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">2026</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Remotion</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">React 19</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Gemini 3.8 Flash</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Playwright</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">YouTube Data API v3</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">CustomTkinter</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Python</span>
              </div>
            </div>
          </a>
        </div>

        {/* Project 4: VoiceDeck */}
        <div id="project-voicedeck" className="group flex flex-col gap-2 bg-background p-3 transition-[background-color] duration-200 ease-out hover:bg-accent-muted">
          <a
            className="flex h-full flex-col gap-2 rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            href="https://github.com/FidelCristopher/VoiceDeck"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-lg border border-line bg-zinc-950 select-none">
              <div className="relative z-10 flex size-28 items-center justify-center p-2 rounded-2xl bg-black/60 border border-white/10 shadow-2xl transition-transform duration-500 ease-out group-hover:scale-105">
                <img alt="VoiceDeck Logo" src="/projects/voicedeck/logo.png" className="size-full object-contain drop-shadow-lg" />
              </div>
            </div>
            <div className="flex flex-col gap-2 p-2">
              <div className="flex items-start justify-between gap-3">
                <p className="text-lg leading-snug font-medium text-balance">VoiceDeck – Hands-Free Speech Pitching Assistant</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path>
                </svg>
              </div>
              <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
                Hands-free presentation and pitching assistant using real-time speech recognition architecture (&lt;100ms latency). Navigate slides and highlight on-screen metrics using natural voice triggers across PowerPoint, Keynote, and Google Slides — 100% offline &amp; on-device.
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">2026</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Speech Recognition</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Python</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Real-Time Audio</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">PyQt6</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Speech DSP</span>
              </div>
            </div>
          </a>
        </div>

        {/* Project 3: Blender Desktop Bridge MCP */}
        <div id="project-blender-mcp" className="group flex flex-col gap-2 bg-background p-3 transition-[background-color] duration-200 ease-out hover:bg-accent-muted">
          <a
            className="flex h-full flex-col gap-2 rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            href="https://github.com/FidelCristopher/blender-desktop-mcp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-lg border border-line bg-zinc-950 select-none">
              <img
                alt="Blender Desktop Bridge MCP Thumbnail"
                src="/projects/blender-mcp/thumbnail.svg"
                className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col gap-2 p-2">
              <div className="flex items-start justify-between gap-3">
                <p className="text-lg leading-snug font-medium text-balance">Blender Desktop Bridge – Model Context Protocol (MCP) Server</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path>
                </svg>
              </div>
              <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
                Bidirectional Model Context Protocol (MCP) server connecting AI coding agents directly to active Blender desktop sessions via local IPC socket streaming. Enables autonomous Python (bpy) execution, real-time 3D asset generation, and viewport feedback.
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">2026</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">MCP Server</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Model Context Protocol</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Python (bpy)</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Socket / IPC</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Automation</span>
              </div>
            </div>
          </a>
        </div>

        {/* Project 4: RailSense */}
        <div id="project-railsense" className="group flex flex-col gap-2 bg-background p-3 transition-[background-color] duration-200 ease-out hover:bg-accent-muted">
          <a
            className="flex h-full flex-col gap-2 rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            href="https://github.com/FidelCristopher/RailSense"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-lg border border-line bg-zinc-950 select-none">
              <div className="relative z-10 flex size-28 items-center justify-center p-2 rounded-2xl bg-black/60 border border-white/10 shadow-2xl transition-transform duration-500 ease-out group-hover:scale-105">
                <img alt="RailSense Logo" src="/projects/railsense/logo.png" className="size-full object-contain drop-shadow-lg" />
              </div>
            </div>
            <div className="flex flex-col gap-2 p-2">
              <div className="flex items-start justify-between gap-3">
                <p className="text-lg leading-snug font-medium text-balance">RailSense – Intelligent Railway Interlocking System</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path>
                </svg>
              </div>
              <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
                Intelligent railway crossing safety and traffic light interlocking system powered by Computer Vision (YOLOv8-seg Instance Segmentation) and real-time hazard area actuation to prevent gridlocked vehicles on train tracks.
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">2026</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Computer Vision</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">YOLOv8-seg</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">PyTorch</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">FastAPI</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Next.js</span>
              </div>
            </div>
          </a>
        </div>

        {/* Project 5: Matcha Simulation */}
        <div id="project-matcha" className="group flex flex-col gap-2 bg-background p-3 transition-[background-color] duration-200 ease-out hover:bg-accent-muted sm:col-span-2">
          <a
            className="flex h-full flex-col gap-2 rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            href="https://github.com/FidelCristopher/matcha-simulation"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="relative flex aspect-[16/8] sm:aspect-[21/9] w-full items-center justify-center overflow-hidden rounded-lg border border-line bg-zinc-950 select-none">
              <img
                alt="Artisan Sparkling Matcha 3D Simulation"
                src="/projects/matcha/thumbnail.svg"
                className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col gap-2 p-2">
              <div className="flex items-start justify-between gap-3">
                <p className="text-lg leading-snug font-medium text-balance">Artisan Sparkling Matcha — 3D Simulation</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                  <path d="M7 7h10v10"></path>
                  <path d="M7 17 17 7"></path>
                </svg>
              </div>
              <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
                Interactive WebGL &amp; 3D real-time landing page for ceremonial sparkling matcha. Features Google &lt;model-viewer&gt; with cursor tilt physics, 3-page horizontal slide navigation (Menu, 3D Layer Pinch, Crafting Lab), and kiosk viewport optimization.
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">2026</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">WebGL</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">3D Viewport</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">JavaScript</span>
                <span data-slot="tag" className="inline-flex items-center rounded-md border border-border bg-muted/60 px-1.5 py-0.5 font-mono text-xs text-muted-foreground">Interactive UI</span>
              </div>
            </div>
          </a>
        </div>

        {/* Future Projects Placeholder */}
        <div className="flex min-h-[160px] flex-col items-center justify-center bg-background p-6 select-none sm:col-span-2 border-t border-line">
          <span className="font-handwritten text-2xl font-medium tracking-wider text-muted-foreground">Still cooking next projects...</span>
        </div>
      </div>
    </div>
  );
}
