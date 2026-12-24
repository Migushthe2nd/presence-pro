import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { deselect } from '../ui';

const ICONS = {
  cursor: 'M5 3l14 8-6 1.5L10 19z',
  box: 'M4 6h16v12H4z',
  corners: 'M4 18V9l7-5 9 4v10zM4 18h16',
  door: 'M4 20h16M7 20V4a13 13 0 0 1 13 13',
  sofa: 'M4 11v6h16v-6M6 11V7h12v4M4 17v2M20 17v2M8 13h8',
  sensor: 'M12 20v-4M8.5 12.5a5 5 0 0 1 7 0M5.5 9.5a9.2 9.2 0 0 1 13 0M3 6.5a13 13 0 0 1 18 0',
  target: 'M12 3v4M12 17v4M3 12h4M17 12h4M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z',
  undo: 'M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12',
  redo: 'M15 7l5 5-5 5M20 12H10a6 6 0 0 0 0 12',
  fit: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  history: 'M12 7v5l3 2M4 12a8 8 0 1 0 2.5-5.8L4 8.5M4 4v4.5h4.5',
  trail: 'M4 18c4 0 3-6 8-6s4-6 8-6',
  menu: 'M4 6h16M4 12h16M4 18h16',
  more: 'M6 12h.01M12 12h.01M18 12h.01',
  close: 'M6 6l12 12M18 6L6 18',
  plus: 'M12 5v14M5 12h14',
  play: 'M7 5l12 7-12 7z',
  pause: 'M8 5v14M16 5v14',
  next: 'M6 5l9 7-9 7zM18 5v14',
  previous: 'M18 5l-9 7 9 7zM6 5v14',
  exclude: 'M5 5h14v14H5zM5 19L19 5',
  view: 'M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  back: 'M19 12H5M11 6l-6 6 6 6',
  up: 'M12 19V5M6 11l6-6 6 6',
  down: 'M12 5v14M6 13l6 6 6-6',
} as const;
export type IconName = keyof typeof ICONS;

export const Icon = ({ name }: { name: IconName }) => (
  <svg viewBox="0 0 24 24" className="icon" aria-hidden="true">
    <path d={ICONS[name]} />
  </svg>
);

export const IconButton = ({ icon, label, onClick, active, disabled }: {
  icon: IconName; label: string; onClick: () => void; active?: boolean; disabled?: boolean;
}) => (
  <button type="button" className={`icon-button ${active ? 'active' : ''}`} aria-label={label} title={label} aria-pressed={active} disabled={disabled} onClick={onClick}>
    <Icon name={icon} />
  </button>
);

/** First thing in every panel about one selected item: back to the overview of this mode. */
export const Back = () => {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    // The panel keeps the scroll position of the list the item was picked from.
    ref.current!.parentElement!.scrollTop = 0;
  }, []);
  return (
    <button ref={ref} type="button" className="back" onClick={deselect}>
      <Icon name="back" />
      Back
    </button>
  );
};

/** Text that is saved when you leave the field or press Enter, so half-typed values never reach the plan. */
export const TextField = ({ label, value, onSave, autoFocus }: { label: string; value: string; onSave: (value: string) => void; autoFocus?: boolean }) => {
  const [draft, setDraft] = useState(value);
  const cancelled = useRef(false);
  useEffect(() => setDraft(value), [value]);
  const commit = () => {
    const next = draft.trim().slice(0, 100);
    const save = !cancelled.current;
    cancelled.current = false;
    if (save && next && next !== value) onSave(next);
    else setDraft(value);
  };
  return (
    <label className="field">
      <span>{label}</span>
      <input
        value={draft}
        maxLength={100}
        autoFocus={autoFocus}
        onFocus={(e) => autoFocus && e.target.select()}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          const undoing = (e.metaKey || e.ctrlKey) && e.key === 'z';
          // Nothing typed yet, so undo is meant for the drawing. A new zone puts the cursor here by itself.
          if (e.key === 'Enter' || (undoing && draft === value)) e.currentTarget.blur();
          if (e.key === 'Escape') {
            cancelled.current = true;
            e.currentTarget.blur();
          }
        }}
      />
    </label>
  );
};

export const NumberField = ({ label, value, unit, onSave, min = -Infinity, max = Infinity, step = 1, decimals = 0, disabled }: {
  label: string; value: number; unit: string; onSave: (value: number) => void | Promise<unknown>; min?: number; max?: number; step?: number; decimals?: number; disabled?: boolean;
}) => {
  const shown = String(Number(value.toFixed(decimals)));
  const [draft, setDraft] = useState(shown);
  const [bad, setBad] = useState(false);
  useEffect(() => {
    setDraft(shown);
    setBad(false);
  }, [shown]);
  const busy = useRef(false);
  // The field stays enabled while saving: a disabled field loses focus, and the next key would act on the drawing.
  const save = async (next: number) => {
    if (busy.current) return;
    busy.current = true;
    try {
      await onSave(next);
    } catch {
      // Refused, and already reported. Show what is really set.
      setDraft(shown);
    } finally {
      busy.current = false;
    }
  };
  const commit = () => {
    const next = Number(draft.replace(',', '.'));
    if (draft.trim() === shown) return setBad(false);
    if (draft.trim() === '' || !Number.isFinite(next) || next < min || next > max) return setBad(true);
    setBad(false);
    void save(next);
  };
  const problem = `Enter a number${min > -Infinity ? ` from ${min}` : ''}${max < Infinity ? ` up to ${max}` : ''}`;
  return (
    <label className="field number">
      <span>{label}</span>
      <span className="with-unit">
        <input
          inputMode="decimal"
          value={draft}
          disabled={disabled}
          aria-invalid={bad}
          title={bad ? problem : undefined}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commit();
            if (e.key === 'Escape') {
              setDraft(shown);
              setBad(false);
            }
            if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
              e.preventDefault();
              const next = Math.min(max, Math.max(min, value + (e.key === 'ArrowUp' ? step : -step)));
              if (next !== value) void save(next);
            }
          }}
        />
        <small>{unit}</small>
      </span>
      {bad && <em className="problem">{problem}</em>}
    </label>
  );
};

export const SelectField = <T extends string>({ label, value, options, onChange, disabled }: {
  label: string; value: T; options: Array<{ value: T; label: string; disabled?: boolean }>; onChange: (value: T) => void; disabled?: boolean;
}) => (
  <label className="field">
    <span>{label}</span>
    <select value={value} disabled={disabled} onChange={(e) => onChange(e.target.value as T)}>
      {options.map((o) => (
        <option key={o.value} value={o.value} disabled={o.disabled}>
          {o.label}
        </option>
      ))}
    </select>
  </label>
);

export const Toggle = ({ label, hint, checked, onChange, disabled }: { label: string; hint?: string | null; checked: boolean; onChange: (checked: boolean) => void; disabled?: boolean }) => (
  <label className="toggle">
    <input type="checkbox" role="switch" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
    <span>
      {label}
      {hint && <small>{hint}</small>}
    </span>
  </label>
);

export const Section = ({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) => (
  <section>
    <header>
      <h3>{title}</h3>
      {action}
    </header>
    {children}
  </section>
);

export const Dialog = ({ title, onClose, children, footer, wide }: { title: string; onClose: () => void; children: ReactNode; footer?: ReactNode; wide?: boolean }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current!;
    if (!dialog.open) dialog.showModal();
    // Browsers let a page refuse to close once, then close anyway. Only this app decides, so open it again.
    const reopen = () => dialog.showModal();
    dialog.addEventListener('close', reopen);
    return () => {
      dialog.removeEventListener('close', reopen);
      dialog.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={wide ? 'wide' : ''}
      aria-labelledby={id}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onPointerDown={(e) => e.target === ref.current && onClose()}
    >
      <div className="dialog-body">
        <header>
          <h2 id={id}>{title}</h2>
          <IconButton icon="close" label="Close" onClick={onClose} />
        </header>
        <div className="dialog-content">{children}</div>
        {footer && <footer>{footer}</footer>}
      </div>
    </dialog>
  );
};

export const Menu = ({ icon, label, children }: { icon: IconName; label: string; children: (close: () => void) => ReactNode }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('pointerdown', outside, true);
    window.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('pointerdown', outside, true);
      window.removeEventListener('keydown', escape);
    };
  }, [open]);
  return (
    <div className="menu" ref={ref}>
      <button type="button" className={`icon-button ${open ? 'active' : ''}`} aria-label={label} title={label} aria-expanded={open} onClick={() => setOpen(!open)}>
        <Icon name={icon} />
      </button>
      {open && <div className="menu-items">{children(() => setOpen(false))}</div>}
    </div>
  );
};
