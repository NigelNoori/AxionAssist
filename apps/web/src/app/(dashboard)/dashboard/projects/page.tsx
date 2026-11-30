import Link from "next/link";
import { ExternalLink, FolderGit2, GitBranch, Plus } from "lucide-react";
import { Badge, Button, PageHeader } from "@/components/dashboard/ui";
import { PROJECTS } from "@/lib/demo-data";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Website projects"
        description="Generate sites from a prompt, edit the code, push to GitHub and deploy."
        actions={<Button href="/dashboard/templates" variant="primary"><Plus className="w-4 h-4" /> New project</Button>}
      />
      <div className="grid md:grid-cols-2 gap-4">
        {PROJECTS.map((p) => (
          <Link key={p.id} href={`/dashboard/projects/${p.id}`} className="group rounded-2xl border border-[#D5E1E3] dark:border-[#22222C] bg-white dark:bg-[#0D0D12] overflow-hidden hover:border-[#00E5D1]/60 transition-colors">
            <div className="h-36 bg-architectural-grid relative flex items-center justify-center border-b border-[#D5E1E3] dark:border-[#22222C]">
              <div aria-hidden="true" className="absolute inset-0 amber-glow-radial opacity-60" />
              <FolderGit2 className="relative w-8 h-8 text-[#008A7E] dark:text-[#00E5D1]" />
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-heading text-lg font-semibold">{p.name}</h2>
                <Badge>{p.status}</Badge>
              </div>
              <div className="mt-3 space-y-1.5 text-xs text-slate-500 dark:text-zinc-400 font-mono">
                <div className="flex items-center gap-2"><ExternalLink className="w-3.5 h-3.5" /> {p.url}</div>
                <div className="flex items-center gap-2"><GitBranch className="w-3.5 h-3.5" /> {p.repo} · {p.framework}</div>
              </div>
              <div className="mt-3 text-xs text-slate-500">Updated {p.updated}</div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
