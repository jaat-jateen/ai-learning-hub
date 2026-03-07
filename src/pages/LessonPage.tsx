import { useParams, Link, Navigate } from "react-router-dom";
import { getLessonBySlug, getNextLesson, getPrevLesson, lessons } from "@/data/lessons";
import { ArrowLeft, ArrowRight, Clock, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import LessonSidebar from "@/components/LessonSidebar";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import QuizSection from "@/components/QuizSection";
import { motion } from "framer-motion";

const LessonPage = () => {
  const { slug } = useParams();
  const lesson = getLessonBySlug(slug || "");

  if (!lesson) return <Navigate to="/lessons" replace />;

  const prev = getPrevLesson(lesson.slug);
  const next = getNextLesson(lesson.slug);
  const lessonIndex = lessons.findIndex((l) => l.slug === lesson.slug);
  const readTime = Math.max(3, Math.ceil(lesson.content.split(/\s+/).length / 200));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <LessonSidebar />
        <main className="flex-1 overflow-y-auto">
          <motion.div
            key={slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mx-auto max-w-3xl px-4 py-8 md:px-8"
          >
            {/* Meta */}
            <div className="mb-6 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="rounded-full bg-primary/10 px-2.5 py-1 font-medium text-primary">
                {lesson.module}
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="h-3.5 w-3.5" />
                Lesson {lessonIndex + 1} of {lessons.length}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {readTime} min read
              </span>
            </div>

            <h1 className="mb-3 text-3xl font-bold leading-tight md:text-4xl">
              {lesson.title}
            </h1>
            <p className="mb-8 text-lg text-muted-foreground">{lesson.description}</p>

            {/* Content */}
            <MarkdownRenderer content={lesson.content} />

            {/* Key Points */}
            <div className="mt-8 rounded-xl border-l-4 border-primary bg-primary/5 p-5">
              <h3 className="mb-3 text-base font-bold">📌 Key Takeaways</h3>
              <ul className="space-y-2">
                {lesson.keyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                      {i + 1}
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* Quiz */}
            {lesson.quiz && <QuizSection quiz={lesson.quiz} />}

            {/* Navigation */}
            <div className="mt-10 flex items-center justify-between border-t pt-6">
              {prev ? (
                <Link to={`/lessons/${prev.slug}`}>
                  <Button variant="ghost" className="gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    <span className="hidden sm:inline">{prev.title}</span>
                    <span className="sm:hidden">Previous</span>
                  </Button>
                </Link>
              ) : (
                <div />
              )}
              {next ? (
                <Link to={`/lessons/${next.slug}`}>
                  <Button className="gap-2 rounded-full">
                    <span className="hidden sm:inline">{next.title}</span>
                    <span className="sm:hidden">Next</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              ) : (
                <Link to="/lessons">
                  <Button className="gap-2 rounded-full">
                    All Lessons <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              )}
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default LessonPage;
