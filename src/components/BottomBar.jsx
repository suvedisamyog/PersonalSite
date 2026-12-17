import { ArrowDownIcon, ArrowUpIcon } from './Icons.jsx';
import PageDots from './PageDots.jsx';

export default function BottomBar({ tabs, active, onSelect }) {
  const total = tabs.length;
  const isLast = active === total - 1;
  const next = tabs[active + 1];

  return (
    <footer className="bottombar">
      <p className="bb-hint">
        <span className="hint-pointer">
          Click a tab, scroll, or use <kbd>←</kbd> <kbd>→</kbd> to switch pages
        </span>
        <span className="hint-touch">Tap a tab or swipe up / down to switch pages</span>
      </p>

      <div className="bb-right">
        <PageDots tabs={tabs} active={active} onSelect={onSelect} />

        {isLast ? (
          <button type="button" className="bb-next" onClick={() => onSelect(0)}>
            Back to start <ArrowUpIcon size={15} />
          </button>
        ) : (
          <button
            type="button"
            className={`bb-next${active === 0 ? ' is-nudging' : ''}`}
            onClick={() => onSelect(active + 1)}
          >
            <span className="muted bb-next-prefix">Next:</span> {next.label}{' '}
            <ArrowDownIcon size={15} className="bb-next-icon" />
          </button>
        )}
      </div>
    </footer>
  );
}
