export function PageIntro({
  label,
  title,
  summary,
}: {
  label: string;
  title: string;
  summary?: string;
}) {
  return (
    <section className="wrap page-intro">
      <p className="eyebrow ruled">{label}</p>
      <h1>{title}</h1>
      {summary && <p className="intro">{summary}</p>}
    </section>
  );
}
