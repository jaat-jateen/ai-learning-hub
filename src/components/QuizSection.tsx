import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface QuizProps {
  quiz: { question: string; options: string[]; answer: number }[];
}

const QuizSection = ({ quiz }: QuizProps) => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (qIdx: number, oIdx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
  };

  const score = quiz.filter((q, i) => answers[i] === q.answer).length;

  return (
    <div className="mt-8 rounded-xl border bg-card p-6">
      <h3 className="mb-4 text-lg font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
        🧪 Quick Quiz
      </h3>
      <div className="space-y-6">
        {quiz.map((q, qIdx) => (
          <div key={qIdx}>
            <p className="mb-3 font-medium text-foreground">{q.question}</p>
            <div className="grid gap-2">
              {q.options.map((opt, oIdx) => {
                const selected = answers[qIdx] === oIdx;
                const correct = submitted && oIdx === q.answer;
                const wrong = submitted && selected && oIdx !== q.answer;
                return (
                  <button
                    key={oIdx}
                    onClick={() => handleSelect(qIdx, oIdx)}
                    className={cn(
                      "rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-all",
                      selected && !submitted && "border-primary bg-primary/10 text-primary",
                      correct && "border-accent bg-accent/10 text-accent",
                      wrong && "border-destructive bg-destructive/10 text-destructive",
                      !selected && !correct && "hover:bg-muted"
                    )}
                  >
                    <span className="flex items-center gap-2">
                      {correct && <CheckCircle2 className="h-4 w-4" />}
                      {wrong && <XCircle className="h-4 w-4" />}
                      {opt}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      {!submitted ? (
        <Button
          onClick={() => setSubmitted(true)}
          disabled={Object.keys(answers).length < quiz.length}
          className="mt-4 rounded-full"
        >
          Check Answers
        </Button>
      ) : (
        <div className="mt-4 rounded-lg bg-muted p-3 text-sm font-medium">
          You got <span className="text-primary">{score}/{quiz.length}</span> correct!
          {score === quiz.length && " 🎉 Perfect score!"}
        </div>
      )}
    </div>
  );
};

export default QuizSection;
