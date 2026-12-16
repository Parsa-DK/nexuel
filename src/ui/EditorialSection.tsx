export function EditorialSection({
  id,
  label,
  title,
  body,
  children,
}: {
  id: string;
  label: string;
  title: string;
  body: string;
  children?: React.ReactNode;
}) {
  return (
    <section id={id} className="section editorial">
      <div className="wrap">
        <p className="eyebrow ruled">{label}</p>
        <div className="split">
          <h2>{title}</h2>
          <div>
            <p>{body}</p>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
