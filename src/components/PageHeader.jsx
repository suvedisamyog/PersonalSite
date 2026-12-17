export default function PageHeader({ index, title, subtitle }) {
  return (
    <header className="page-header">
      <p className="eyebrow mono">
        <span className="muted">{index} —</span> {title.toLowerCase()}
      </p>
      <h1 className="page-title">{title}</h1>
      {subtitle && <p className="page-subtitle">{subtitle}</p>}
    </header>
  );
}
