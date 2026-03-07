import { Link, useParams } from "react-router-dom";
import { modules, getLessonsByModule } from "@/data/lessons";
import { cn } from "@/lib/utils";
import { CheckCircle2, Circle } from "lucide-react";

const LessonSidebar = () => {
  const { slug } = useParams();

  return (
    <aside className="hidden w-72 shrink-0 border-r bg-card p-4 lg:block">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Course Content
      </h3>
      <div className="space-y-5">
        {modules.map((mod) => {
          const modLessons = getLessonsByModule(mod.name);
          return (
            <div key={mod.name}>
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
                <span>{mod.icon}</span>
                <span>{mod.name}</span>
              </div>
              <div className="ml-3 space-y-0.5 border-l pl-3">
                {modLessons.map((lesson) => (
                  <Link
                    key={lesson.slug}
                    to={`/lessons/${lesson.slug}`}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors hover:bg-muted",
                      slug === lesson.slug
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground"
                    )}
                  >
                    {slug === lesson.slug ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary" />
                    ) : (
                      <Circle className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span className="truncate">{lesson.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default LessonSidebar;
