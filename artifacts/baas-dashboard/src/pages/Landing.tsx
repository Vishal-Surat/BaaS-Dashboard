import { useState, useEffect } from "react";
import { Link } from "wouter";
import {
  Database, Shield, Zap, FolderOpen, Cpu, Radio,
  Github, ArrowRight, Check, Star, ChevronRight, Rocket
} from "lucide-react";

function Navbar({ scrolled }: { scrolled: boolean }) {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-border/60 bg-background/80 backdrop-blur-xl" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Rocket className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg text-foreground tracking-tight">BasePilot</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {["Features", "Pricing", "Docs", "Blog"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {item}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5">
            Log in
          </Link>
          <Link href="/signup" className="inline-flex items-center gap-1.5 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-lg transition-colors">
            Start for free <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </nav>
  );
}

function HeroBadge() {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-sm font-medium text-primary mb-8">
      <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
      Now in Public Beta
      <ChevronRight className="h-3.5 w-3.5" />
    </div>
  );
}

function DashboardMockup() {
  return (
    <div className="relative mx-auto max-w-4xl mt-16">
      <div className="absolute inset-0 -z-10 bg-primary/20 blur-[80px] rounded-full scale-75 opacity-40" />
      <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden shadow-2xl shadow-black/40">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50 bg-muted/30">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500/70" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/70" />
            <div className="h-3 w-3 rounded-full bg-green-500/70" />
          </div>
          <div className="flex-1 mx-4">
            <div className="h-5 rounded-md bg-muted/60 w-48 mx-auto" />
          </div>
        </div>
        <div className="flex h-[360px]">
          <div className="w-48 border-r border-border/40 bg-sidebar/60 p-3 flex flex-col gap-1 shrink-0">
            <div className="h-6 rounded bg-primary/20 mb-3" />
            {[80, 65, 72, 55, 68].map((w, i) => (
              <div key={i} className={`h-7 rounded-md flex items-center gap-2 px-2 ${i === 1 ? "bg-primary/15 border border-primary/20" : "hover:bg-muted/40"}`}>
                <div className={`h-3.5 w-3.5 rounded-sm ${i === 1 ? "bg-primary/70" : "bg-muted-foreground/30"}`} />
                <div className={`h-2 rounded`} style={{ width: `${w}%`, background: i === 1 ? "hsl(var(--primary)/0.5)" : "hsl(var(--muted-foreground)/0.2)" }} />
              </div>
            ))}
            <div className="mt-auto pt-2 border-t border-border/30">
              <div className="h-8 rounded-md bg-muted/30 flex items-center gap-2 px-2">
                <div className="h-5 w-5 rounded-full bg-muted-foreground/20" />
                <div className="h-2 w-20 rounded bg-muted-foreground/20" />
              </div>
            </div>
          </div>
          <div className="flex-1 p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="h-5 w-32 rounded bg-foreground/20 mb-1.5" />
                <div className="h-3 w-48 rounded bg-muted-foreground/20" />
              </div>
              <div className="h-8 w-28 rounded-lg bg-primary/25 border border-primary/30" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[["bg-primary/10 border-primary/20", "bg-primary/40", "bg-primary/20"], ["bg-blue-500/10 border-blue-500/20", "bg-blue-500/40", "bg-blue-400/20"], ["bg-emerald-500/10 border-emerald-500/20", "bg-emerald-500/40", "bg-emerald-400/20"]].map(([bg, accent, bar], i) => (
                <div key={i} className={`rounded-xl border p-3 ${bg}`}>
                  <div className={`h-2.5 w-10 rounded-full mb-2 ${accent}`} />
                  <div className={`h-6 w-16 rounded font-bold mb-1 ${accent}`} />
                  <div className={`h-2 w-14 rounded ${bar}`} />
                </div>
              ))}
            </div>
            <div className="flex-1 rounded-xl border border-border/40 bg-muted/10 overflow-hidden">
              <div className="flex gap-3 px-4 py-2 border-b border-border/30 bg-muted/20">
                {["id", "email", "role", "created_at"].map((col) => (
                  <div key={col} className="h-2 rounded flex-1 bg-muted-foreground/25" />
                ))}
              </div>
              {[90, 75, 82, 68].map((_, i) => (
                <div key={i} className="flex gap-3 px-4 py-2.5 border-b border-border/20 hover:bg-muted/10">
                  {[35, 60, 30, 50].map((w, j) => (
                    <div key={j} className="flex-1 h-2 rounded bg-foreground/10" style={{ width: `${w}%` }} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const features = [
  { icon: Database, title: "Postgres Database", desc: "Full-power Postgres with auto-scaling, point-in-time recovery, and connection pooling built in.", color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
  { icon: Shield, title: "Authentication", desc: "Email, OAuth (Google, GitHub, more), magic links, and phone auth. JWT-based and fully extensible.", color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/20" },
  { icon: Zap, title: "Instant APIs", desc: "Auto-generated REST and GraphQL APIs from your database schema. Zero configuration.", color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20" },
  { icon: FolderOpen, title: "File Storage", desc: "Store, organize, transform, and serve any file with a single line of code. CDN included.", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  { icon: Cpu, title: "Edge Functions", desc: "Deploy TypeScript/Deno functions globally in seconds. Sub-millisecond cold starts.", color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/20" },
  { icon: Radio, title: "Realtime", desc: "Subscribe to any database change. Broadcast messages. Build collaborative apps instantly.", color: "text-pink-400", bg: "bg-pink-500/10 border-pink-500/20" },
];

const codeLines = [
  { type: "keyword", text: "import" },
  { type: "normal", text: " { createClient } " },
  { type: "keyword", text: "from" },
  { type: "string", text: " '@basepilot/js'" },
];

function CodeBlock() {
  return (
    <div className="rounded-xl border border-border/50 bg-zinc-950 overflow-hidden shadow-xl">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border/40 bg-zinc-900/60">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        </div>
        <span className="text-xs text-muted-foreground ml-2 font-mono">index.ts</span>
      </div>
      <pre className="p-5 text-sm font-mono leading-relaxed overflow-x-auto">
        <code>
          <span className="text-violet-400">import</span>
          <span className="text-foreground/80"> {"{ createClient }"} </span>
          <span className="text-violet-400">from</span>
          <span className="text-emerald-400"> {'\'@basepilot/js\''}</span>
          {"\n\n"}
          <span className="text-muted-foreground">{"// Initialize the client"}</span>
          {"\n"}
          <span className="text-keyword text-blue-400">const</span>
          <span className="text-foreground"> basepilot = </span>
          <span className="text-yellow-300">createClient</span>
          <span className="text-foreground">{"(\n  "}</span>
          <span className="text-emerald-400">{'\'https://your-project.basepilot.io\''}</span>
          <span className="text-foreground">{",\n  "}</span>
          <span className="text-emerald-400">{'\'your-anon-key\''}</span>
          <span className="text-foreground">{")\n\n"}</span>
          <span className="text-muted-foreground">{"// Query your data"}</span>
          {"\n"}
          <span className="text-blue-400">const</span>
          <span className="text-foreground"> {"{ data, error }"} = </span>
          <span className="text-violet-400">await</span>
          <span className="text-foreground"> basepilot{"\n"}</span>
          <span className="text-foreground">{"  ."}</span>
          <span className="text-yellow-300">from</span>
          <span className="text-foreground">{"("}</span>
          <span className="text-emerald-400">{'\'users\''}</span>
          <span className="text-foreground">{")\n  ."}</span>
          <span className="text-yellow-300">select</span>
          <span className="text-foreground">{"("}</span>
          <span className="text-emerald-400">{'\'*\''}</span>
          <span className="text-foreground">{")\n  ."}</span>
          <span className="text-yellow-300">order</span>
          <span className="text-foreground">{"("}</span>
          <span className="text-emerald-400">{'\'created_at\''}</span>
          <span className="text-foreground">{", { ascending: "}</span>
          <span className="text-blue-400">false</span>
          <span className="text-foreground">{" })"}</span>
        </code>
      </pre>
    </div>
  );
}

const pricing = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    desc: "Perfect for side projects and learning.",
    features: ["500MB Database", "1GB File Storage", "50K API calls/month", "Community Support", "2 Projects"],
    cta: "Start for free",
    variant: "outline",
    popular: false,
  },
  {
    name: "Pro",
    price: "$25",
    period: "/month",
    desc: "For teams shipping to production.",
    features: ["8GB Database", "100GB File Storage", "5M API calls/month", "Email Support", "Unlimited Projects"],
    cta: "Start with Pro",
    variant: "primary",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For large organizations with specific needs.",
    features: ["Unlimited Database", "Unlimited Storage", "Unlimited API calls", "Dedicated Support + SLA", "SSO & Audit Logs"],
    cta: "Contact sales",
    variant: "outline",
    popular: false,
  },
];

const testimonials = [
  { quote: "BasePilot cut our backend setup time by 80%. We shipped our MVP in a weekend — something that would have taken months before.", name: "Sarah Chen", role: "CTO, Lumi Labs" },
  { quote: "The realtime subscriptions and instant APIs are genuinely magical. I've never moved this fast in my 12 years as an engineer.", name: "Marcus Williams", role: "Staff Engineer, Stripe" },
  { quote: "We migrated from Firebase in one afternoon. Better performance, lower cost, and we actually own our data now.", name: "Priya Sharma", role: "Founder, Flowify" },
];

const stats = [
  { value: "50K+", label: "Active Projects" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "<50ms", label: "Avg. Latency" },
  { value: "Open Source", label: "MIT Licensed" },
];

export default function Landing() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Navbar scrolled={scrolled} />

      {/* Hero */}
      <section className="relative pt-36 pb-20 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-primary/8 rounded-full blur-[120px]" />
          <div className="absolute top-20 left-1/4 w-64 h-64 bg-violet-500/5 rounded-full blur-[80px]" />
          <div className="absolute top-40 right-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-[80px]" />
        </div>
        <div className="max-w-4xl mx-auto">
          <HeroBadge />
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.08] mb-6">
            The open-source{" "}
            <span className="bg-gradient-to-r from-primary via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Firebase alternative
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Build in a weekend, scale to millions. BasePilot gives your team a Postgres database, Authentication, instant APIs, Edge Functions, Storage, and Realtime subscriptions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
            <Link href="/signup" className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-7 py-3.5 rounded-xl font-semibold text-base transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5">
              Start your project <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="https://github.com" className="inline-flex items-center gap-2 border border-border hover:border-border/80 bg-card/50 hover:bg-card px-7 py-3.5 rounded-xl font-semibold text-base transition-all text-foreground">
              <Github className="h-4 w-4" />
              View on GitHub
            </a>
          </div>
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            <span className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />)}
            </span>
            Trusted by 10,000+ developers · No credit card required
          </p>
        </div>
        <DashboardMockup />
      </section>

      {/* Stats */}
      <section className="border-y border-border/40 bg-muted/20 py-10 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-border/40">
          {stats.map((s, i) => (
            <div key={i} className="text-center px-6">
              <div className="text-2xl md:text-3xl font-bold text-foreground">{s.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4 px-3 py-1 rounded-full border border-primary/20 bg-primary/5">Features</div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Everything you need to ship faster</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Stop building infrastructure. Start building your product.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div key={i} className={`group relative rounded-2xl border p-6 bg-card/40 hover:bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 cursor-default ${f.bg}`}>
                <div className={`inline-flex p-2.5 rounded-xl mb-4 ${f.bg}`}>
                  <f.icon className={`h-5 w-5 ${f.color}`} />
                </div>
                <h3 className="font-semibold text-lg mb-2 text-foreground">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                <div className={`absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity rounded-b-2xl bg-gradient-to-r from-transparent ${f.color.replace("text-", "via-")} to-transparent`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Demo */}
      <section className="py-24 px-6 bg-muted/10 border-y border-border/30">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4 px-3 py-1 rounded-full border border-primary/20 bg-primary/5">Developer Experience</div>
            <h2 className="text-4xl font-bold tracking-tight mb-6">Set up in minutes, not months</h2>
            <div className="space-y-5">
              {[
                { title: "Install the SDK", desc: "One package. Works with React, Next.js, Vue, Svelte, or plain TypeScript." },
                { title: "Connect your project", desc: "Point to your BasePilot URL and anon key. Your schema is auto-detected." },
                { title: "Query like a pro", desc: "Fluent, type-safe API with full autocomplete. Write less, ship more." },
              ].map((step, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary">{i + 1}</div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Check className="h-4 w-4 text-primary" />
                      <span className="font-semibold text-foreground">{step.title}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link href="/signup" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                Get started now <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <CodeBlock />
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-4 px-3 py-1 rounded-full border border-primary/20 bg-primary/5">Pricing</div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Simple, transparent pricing</h2>
            <p className="text-xl text-muted-foreground">Scale from zero to production without surprises.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricing.map((plan, i) => (
              <div key={i} className={`relative rounded-2xl border p-7 flex flex-col ${plan.popular ? "border-primary bg-primary/5 shadow-lg shadow-primary/10" : "border-border/50 bg-card/40"}`}>
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">Most Popular</span>
                  </div>
                )}
                <div className="mb-6">
                  <div className="font-semibold text-foreground mb-1">{plan.name}</div>
                  <div className="flex items-end gap-1 mb-2">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground mb-1">{plan.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{plan.desc}</p>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-sm">
                      <Check className="h-4 w-4 text-primary shrink-0" />
                      <span className="text-foreground/80">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/signup" className={`block w-full text-center py-2.5 rounded-xl font-semibold text-sm transition-all ${plan.popular ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20" : "border border-border hover:bg-muted/50 text-foreground"}`}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-muted/10 border-y border-border/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight mb-4">Loved by developers</h2>
            <p className="text-muted-foreground text-xl">Don't take our word for it.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="rounded-2xl border border-border/50 bg-card/40 p-7 flex flex-col gap-5 hover:bg-card/60 transition-colors">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-foreground/80 text-sm leading-relaxed italic flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-border/30">
                  <div className="h-9 w-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden border border-primary/20 bg-gradient-to-br from-primary/10 via-background to-cyan-500/5 p-14 text-center shadow-2xl shadow-primary/5">
            <div className="absolute inset-0 -z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-primary/15 blur-[60px] rounded-full" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Start building today</h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-lg mx-auto">
              Join thousands of developers shipping faster with BasePilot. Free forever on the Starter plan.
            </p>
            <Link href="/signup" className="inline-flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5">
              Start for free <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-card/20 px-6 pt-16 pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
                  <Rocket className="h-3.5 w-3.5 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground">BasePilot</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">The open-source Firebase alternative. Build and scale your backend in minutes.</p>
            </div>
            {[
              { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap", "Status"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Press", "Contact"] },
              { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"] },
            ].map((col) => (
              <div key={col.title}>
                <div className="font-semibold text-sm text-foreground mb-4">{col.title}</div>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-border/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <span>© 2025 BasePilot, Inc. All rights reserved.</span>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
