import { notFound } from "next/navigation";
import { requireUser } from "@/lib/session";
import { kindByRoute } from "@/lib/content";
import { ContentForm } from "@/components/forms/ContentForm";
import { PageTitle } from "@/components/ui";

export default async function NewContent({ params }: { params: Promise<{ kind: string }> }) {
  const cfg = kindByRoute((await params).kind);
  if (!cfg) notFound();
  await requireUser(["ADMIN", "EDITOR"]);
  return (
    <>
      <PageTitle eyebrow={cfg.plural} title={`New ${cfg.singular}`} />
      <ContentForm cfg={cfg} />
    </>
  );
}
