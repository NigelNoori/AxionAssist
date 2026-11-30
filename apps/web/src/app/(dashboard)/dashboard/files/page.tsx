import { FileText, Upload } from "lucide-react";
import { Badge, Button, PageHeader, Panel, Table, Td } from "@/components/dashboard/ui";
import { FILES } from "@/lib/demo-data";

export const metadata = { title: "Files & Knowledge" };

export default function FilesPage() {
  return (
    <>
      <PageHeader title="Files & knowledge" description="Upload docs once — they’re chunked, embedded (pgvector) and used by chat and agents with citations." actions={<Button variant="primary"><Upload className="w-4 h-4" /> Upload</Button>} />
      <label className="block rounded-2xl border-2 border-dashed border-[#D5E1E3] dark:border-[#2A2A38] p-10 text-center cursor-pointer hover:border-[#00E5D1] transition-colors">
        <Upload className="mx-auto w-6 h-6 text-[#008A7E] dark:text-[#00E5D1]" />
        <span className="mt-3 block text-sm font-medium">Drop PDF, DOCX, MD, CSV or TXT files</span>
        <span className="block text-xs text-slate-500 mt-1">Up to 50 MB each · stored in Canada</span>
        <input type="file" multiple className="sr-only" />
      </label>
      <Panel title="Knowledge base" className="mt-6" padded={false}>
        <Table head={["File", "Size", "Chunks", "Status", "Uploaded"]}>
          {FILES.map((f) => (
            <tr key={f.id}>
              <Td><span className="inline-flex items-center gap-2"><FileText className="w-4 h-4 text-slate-400" />{f.name}</span></Td>
              <Td className="tabular-nums">{f.size}</Td>
              <Td className="tabular-nums">{f.chunks || "—"}</Td>
              <Td>{f.indexed ? <Badge tone="active">Indexed</Badge> : <Badge tone="running">Indexing</Badge>}</Td>
              <Td className="text-slate-500">{f.uploaded}</Td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
