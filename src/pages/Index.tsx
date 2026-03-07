import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Brain, Code, Layers, Lightbulb, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { modules, lessons } from "@/data/lessons";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

const features = [
  { icon: Brain, title: "AI Fundamentals", desc: "Understand what AI is, how it works, and its history" },
  { icon: Layers, title: "Machine Learning", desc: "Learn supervised, unsupervised, and reinforcement learning" },
  { icon: Sparkles, title: "Deep Learning", desc: "Neural networks, NLP, computer vision, and generative AI" },
  { icon: Code, title: "Hands-On Tools", desc: "Python, TensorFlow, PyTorch, and real-world frameworks" },
  { icon: Lightbulb, title: "Real Applications", desc: "AI in healthcare, business, daily life, and the future" },
  { icon: Users, title: "Built for Friends", desc: "Simple, fun, and designed to learn together" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-20 pt-16 md:pt-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,hsl(250_85%_60%/0.12),transparent_60%)]" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground">
            <BookOpen className="h-4 w-4" />
            {lessons.length} comprehensive lessons
          </div>
          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Learn <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Artificial Intelligence</span> from Zero
          </h1>
          <p className="mx-auto mb-8 max-w-xl text-lg text-muted-foreground">
            A complete beginner's guide to AI, machine learning, and deep learning. Built for friends who want to understand the future of technology.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/lessons/what-is-ai">
              <Button size="lg" className="rounded-full text-base font-semibold">
                Start Learning <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/modules">
              <Button variant="outline" size="lg" className="rounded-full text-base font-semibold">
                Browse Modules
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="border-t bg-card/50 px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-2xl font-bold md:text-3xl">
            Everything you need to understand AI
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.4 }}
                className="rounded-xl border bg-card p-5 transition-shadow hover:shadow-md"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <f.icon className="mb-3 h-8 w-8 text-primary" />
                <h3 className="mb-1 text-base font-semibold">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules overview */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center text-2xl font-bold md:text-3xl">Course Modules</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((mod, i) => {
              const count = lessons.filter((l) => l.module === mod.name).length;
              return (
                <Link
                  key={mod.name}
                  to="/modules"
                  className="group rounded-xl border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-md"
                >
                  <span className="mb-2 block text-2xl">{mod.icon}</span>
                  <h3 className="text-sm font-semibold group-hover:text-primary">{mod.name}</h3>
                  <p className="text-xs text-muted-foreground">{count} lessons</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t px-4 py-16">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="mb-4 text-2xl font-bold">Ready to start?</h2>
          <p className="mb-6 text-muted-foreground">
            Jump into the first lesson and begin your AI journey today. No prior experience needed.
          </p>
          <Link to="/lessons/what-is-ai">
            <Button size="lg" className="rounded-full font-semibold">
              Begin Chapter 1 <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-4 py-8 text-center text-sm text-muted-foreground">
        <p>AI Academy — Built with ❤️ for friends who want to learn AI</p>
      </footer>
    </div>
  );
};

export default Index;
