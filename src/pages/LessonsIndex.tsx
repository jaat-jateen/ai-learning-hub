import { Link } from "react-router-dom";
import { lessons, modules } from "@/data/lessons";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

const LessonsIndex = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="mb-2 text-3xl font-bold">All Lessons</h1>
        <p className="mb-8 text-muted-foreground">
          {lessons.length} lessons covering all AI basics. Start from the beginning or jump to any topic.
        </p>

        <div className="space-y-2">
          {lessons.map((lesson, i) => (
            <motion.div
              key={lesson.slug}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03, duration: 0.3 }}
            >
              <Link
                to={`/lessons/${lesson.slug}`}
                className="group flex items-center gap-4 rounded-xl border bg-card p-4 transition-all hover:border-primary/30 hover:shadow-sm"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold group-hover:text-primary truncate">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-muted-foreground truncate">{lesson.description}</p>
                </div>
                <span className="hidden rounded-full bg-muted px-2.5 py-1 text-[10px] font-medium text-muted-foreground sm:block">
                  {lesson.module}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LessonsIndex;
