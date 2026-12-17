export default function PageDots({ tabs, active, onSelect }) {
  return (
    <nav className="page-dots" aria-label="Page indicator">
      {tabs.map((t, i) => (
        <button
          key={t.id}
          type="button"
          className={`page-dot${i === active ? ' is-active' : ''}`}
          onClick={() => onSelect(i)}
          aria-label={`Go to ${t.label}`}
          aria-current={i === active ? 'page' : undefined}
          tabIndex={-1}
        >
          <span className="page-dot-label">{t.label}</span>
        </button>
      ))}
    </nav>
  );
}
