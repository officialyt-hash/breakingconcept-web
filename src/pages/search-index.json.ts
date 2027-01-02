import { getCollection } from "astro:content";

export async function GET() {
  const concepts = await getCollection("concepts");
  const bpharm = await getCollection("bpharm");
  const clean = (s) => String(s || '').replace(/\.mdx?$/i, '');

  const items = [
    { title: "3D Dissection Studio", desc: "Interactive 3D human anatomy organs & body systems (Heart, Brain, Kidney, Lungs, Liver, Stomach, Eye, Skeletal, Muscular, Nervous).", url: "/3d-lab/", tag: "3D Lab" },
    { title: "B.Pharm Practicals & Viva Hub (Sem 1-8)", desc: "Semester-wise and subject-wise PCI B.Pharm practical manuals, IP assays, diagrams & viva questions.", url: "/bpharm/practicals/", tag: "Practicals" },
    { title: "Concept Library (6 Tracks)", desc: "Pharmacology, Drug Classification, WHO GMP & Safety, Body & Reactions, Nutraceuticals, Pharma Industry.", url: "/concepts/", tag: "Concepts" },
    ...concepts.map((c) => ({
      title: c.data.title,
      desc: c.data.description || '',
      url: "/concepts/" + clean(c.slug || c.id) + "/",
      tag: c.data.category || "Concept"
    })),
    ...bpharm.map((b) => ({
      title: b.data.title,
      desc: b.data.description || '',
      url: "/bpharm/" + clean(b.slug || b.id) + "/",
      tag: [b.data.semester ? ("Sem " + b.data.semester) : "", b.data.subjectCode || "", b.data.subject || b.data.type || "B.Pharm"].filter(Boolean).join(" | ")
    }))
  ];

  return new Response(JSON.stringify(items), {
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}
