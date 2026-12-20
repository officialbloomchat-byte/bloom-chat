import { ExperiencePage } from "@/components/ExperiencePage";
import { experiences } from "@/data/experiences";
import { pageMetadata } from "@/lib/seo";

const experience = experiences[0];
export const metadata = pageMetadata(experience.title, experience.description, experience.path);
export default function RandomChatPage() { return <ExperiencePage experience={experience} />; }
