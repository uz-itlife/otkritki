import type { Metadata } from "next";
import { HelpPage } from "@/components/DocPage";
import { ru } from "@/i18n/ru";

/* The first sentence of the intro. */
const intro = String(ru.help.sections[0].body[0]);

export const metadata: Metadata = { title: ru.help.title, description: intro.slice(0, intro.indexOf(". ") + 1) };

export default HelpPage;
