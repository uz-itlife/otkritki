import type { Metadata } from "next";
import Editor from "@/components/Editor";
import { ru } from "@/i18n/ru";

export const metadata: Metadata = { title: ru.editor.pageTitle };

export default function CreatePage() {
  return <Editor />;
}
