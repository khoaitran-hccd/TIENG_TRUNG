import { notFound } from "next/navigation";
import { getLessonDetailsAction } from "@/server/actions/curriculum-actions";
import { LessonPlayer } from "@/components/learning/lesson-player";

export const dynamic = "force-dynamic";

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const lesson = await getLessonDetailsAction(code);

  if (!lesson) {
    notFound();
  }

  return <LessonPlayer key={lesson.code} lesson={lesson as any} />;
}
