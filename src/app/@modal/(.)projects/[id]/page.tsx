import { notFound } from "next/navigation";
import { FEATURED_PROJECTS } from "@/data/config";

// Add your own project page components here and map them by id.
// Example:
//   import MyProject from "@/components/projects/MyProject";
//   if (id === "my-project") return <div id="modal-scroller" ...><MyProject /></div>;

export default async function ProjectModal({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = FEATURED_PROJECTS.find(p => p.id === id);
  if (!project) return notFound();

  return (
    <div id="modal-scroller" className="fixed inset-0 z-[100] w-full h-full overflow-y-auto bg-[#050505]">
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-8">
        <p className="text-[10px] font-code uppercase tracking-[0.3em] text-white/40">Project Detail</p>
        <h1 className="text-6xl md:text-9xl font-headline font-bold uppercase tracking-tighter text-primary">
          {project.description}
        </h1>
        <p className="font-code text-white/40 text-sm text-center">
          Create a component in <code className="text-primary">src/components/projects/</code> and import it here.
        </p>
      </div>
    </div>
  );
}
