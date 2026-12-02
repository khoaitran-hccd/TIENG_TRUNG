import { notFound } from "next/navigation";
import { getExamForRunnerAction } from "@/server/actions/exam-actions";
import { ExamRunner } from "@/components/exams/exam-runner";

export const dynamic = "force-dynamic";

export default async function ExamRunnerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const exam = await getExamForRunnerAction(id);

  if (!exam) {
    notFound();
  }

  return <ExamRunner exam={exam as any} />;
}
