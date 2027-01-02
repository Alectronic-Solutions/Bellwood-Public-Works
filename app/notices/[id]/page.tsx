import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { notices } from "@/content/notices";
import { NoticeDetail } from "@/components/notices/NoticeDetail";

interface NoticePageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return notices.map((notice) => ({ id: notice.id }));
}

export async function generateMetadata({ params }: NoticePageProps): Promise<Metadata> {
  const { id } = await params;
  const notice = notices.find((item) => item.id === id);
  return { title: notice ? notice.title : "Notice" };
}

export default async function NoticePage({ params }: NoticePageProps) {
  const { id } = await params;
  const notice = notices.find((item) => item.id === id);

  if (!notice) {
    notFound();
  }

  return <NoticeDetail notice={notice} />;
}
