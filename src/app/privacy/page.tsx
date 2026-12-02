import type { Metadata } from "next";
import { PrivacyPage } from "@/components/DocPage";
import { ru } from "@/i18n/ru";

export const metadata: Metadata = { title: ru.privacy.title, description: String(ru.privacy.body[0]) };

export default PrivacyPage;
