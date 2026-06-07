import { notFound } from "next/navigation";
import { FEATURED_PROJECTS } from "@/data/config";

// Add your own project page components here and map them by id.
// Example:
//   import MyProjectPage from "@/components/projects/MyProjectPage";
//   if (params.id === "my-project") return <MyProjectPage />;

export default function StandaloneProjectPage({ params }: { params: { id: string } }) {
  const project = FEATURED_PROJECTS.find(p => p.id === params.id);
  if (!project) return notFound();

  // TODO: Replace this placeholder with your own project page component.
  return (
    <main className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center gap-6 px-8">
      <p className="text-[10px] font-code uppercase tracking-[0.3em] opacity-40">Project Detail</p>
      <h1 className="text-6xl md:text-9xl font-headline font-bold uppercase tracking-tighter text-primary">
        {project.description}
      </h1>
      <p className="font-code text-white/40 text-sm">
        Create a component in <code className="text-primary">src/components/projects/</code> and
        import it here to replace this placeholder.
      </p>
    </main>
  );
}
