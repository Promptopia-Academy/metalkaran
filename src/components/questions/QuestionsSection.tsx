"use client";
import type { IQuestion, IQuestionSectionProps } from "@/types/type";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useEffect, useState } from "react";
import { getQuestions } from "@/lib/cms/questionsApi";

export function QuestionSection({
  title = "سوالات متداول",
}: IQuestionSectionProps) {
  const [questions, setQuestions] = useState<IQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const load = async () => {
    try {
      setLoading(true);
      const data = await getQuestions();
      setQuestions(data);
    } catch (err) {
      alert(err instanceof Error ? err.message : "خطا در دریافت سوالات");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);
  return (
    <div className="min-h-0 mt-10 px-4 sm:px-6 md:px-28 pb-8">
      <div className="text-center pt-3">
        <h1 className="text-3xl font-semibold">{title}</h1>
      </div>
      <Accordion
        type="single"
        collapsible
        className="mx-auto flex w-full max-w-3xl flex-col gap-3 py-10"
        dir="rtl"
      >
        {questions?.map((item) => (
          <AccordionItem
            key={item.id}
            value={`item-${item.id}`}
            className="mx-auto w-full max-w-[390px] overflow-hidden rounded-2xl border-0 bg-white text-right shadow-sm"
          >
            <AccordionTrigger className="w-full rounded-none bg-[#1E78AA] px-4 py-4 text-right text-white hover:no-underline">
              <span className="flex-1 text-right">{item.question}</span>
            </AccordionTrigger>
            <AccordionContent className="bg-white px-4 text-right text-balance">
              <p className="whitespace-pre-wrap leading-7">{item.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
