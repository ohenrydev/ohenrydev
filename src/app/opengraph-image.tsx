import { OG_SIZE, renderOgCard } from "@/lib/og-card";

export const alt = "Henrique Martins, Tech Lead & Platform Engineer";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    eyebrow: "ohenry.dev",
    title: "Henrique Martins",
    subtitle: "Tech Lead & Platform Engineer building GenAI products for global customer experience",
    tags: ["LLMs · RAG · Agents", "Multi-tenant SaaS", "IAM", "Kubernetes"],
  });
}
