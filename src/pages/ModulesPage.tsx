import { Link } from "react-router-dom";
import { modules, getLessonsByModule } from "@/data/lessons";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

const ModulesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="mb-2 text-3xl font-bold">Course Modules</h1>
        <p className="mb-8 text-muted-foreground">
          The course is divided into {modules.length} modules. Each module covers a key area of AI.
        </p>

        <div className="space-y-6">
          {modules.map((mod, mi) => {
            const modLessons = getLessonsByModule(mod.name);
            return (
              <motion.div
                key={mod.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: mi * 0.08, duration: 0.4 }}
                className="rounded-xl border bg-card p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="text-3xl">{mod.icon}</span>
                  <div>
                    <h2 className="text-lg font-bold">{mod.name}</h2>
                    <p className="text-sm text-muted-foreground">{modLessons.length} lessons</p>
                  </div>
                </div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {modLessons.map((lesson) => (
                    <Link
                      key={lesson.slug}
                      to={`/lessons/${lesson.slug}`}
                      className="group flex items-center gap-2 rounded-lg border bg-background p-3 transition-all hover:border-primary/30"
                    >
                      <span className="flex-1 text-sm font-medium group-hover:text-primary truncate">
                        {lesson.title}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-primary" />
                    </Link>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ModulesPage;
