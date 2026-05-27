/* Shared primitives + icons. Exports to window for cross-file use. */

const { useState, useEffect, useRef, useMemo, useCallback } = React;

/* ─── Icons (lucide-styled inline SVGs) ─── */
const Icon = ({ name, size = 16, strokeWidth = 1.75, className = '', style }) => {
  const paths = ICON_PATHS[name];
  if (!paths) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {paths}
    </svg>
  );
};

const ICON_PATHS = {
  layout:        (<><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></>),
  grid:          (<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>),
  list:          (<><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="0.5" fill="currentColor"/><circle cx="4" cy="12" r="0.5" fill="currentColor"/><circle cx="4" cy="18" r="0.5" fill="currentColor"/></>),
  kanban:        (<><rect x="3" y="3" width="5" height="14" rx="1"/><rect x="10" y="3" width="5" height="10" rx="1"/><rect x="17" y="3" width="4" height="18" rx="1"/></>),
  inbox:         (<><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z"/></>),
  user:          (<><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>),
  users:         (<><circle cx="9" cy="8" r="3.5"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4a3.5 3.5 0 0 1 0 7"/><path d="M22 21a6 6 0 0 0-4-5.7"/></>),
  settings:      (<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></>),
  creditCard:    (<><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></>),
  search:        (<><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></>),
  plus:          (<><path d="M12 5v14M5 12h14"/></>),
  check:         (<><path d="m5 12 5 5L20 7"/></>),
  x:             (<><path d="M18 6 6 18M6 6l18 18" transform="scale(0.83)"/></>),
  chevronDown:   (<><path d="m6 9 6 6 6-6"/></>),
  chevronRight:  (<><path d="m9 6 6 6-6 6"/></>),
  chevronLeft:   (<><path d="m15 6-6 6 6 6"/></>),
  moon:          (<><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></>),
  sun:           (<><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>),
  bell:          (<><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></>),
  more:          (<><circle cx="5" cy="12" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="19" cy="12" r="1.2" fill="currentColor"/></>),
  calendar:      (<><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>),
  filter:        (<><path d="M22 3H2l8 9.5V19l4 2v-8.5L22 3Z"/></>),
  sort:          (<><path d="M3 6h18M6 12h12M10 18h4"/></>),
  command:       (<><path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3Z"/></>),
  hash:          (<><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></>),
  archive:       (<><rect x="3" y="3" width="18" height="5" rx="1"/><path d="M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8M10 12h4"/></>),
  message:       (<><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/></>),
  paperclip:     (<><path d="m21.4 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></>),
  trash:         (<><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></>),
  edit:          (<><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></>),
  flag:          (<><path d="M4 21V4l8 2h8l-2 6 2 6h-8l-8-2"/></>),
  link:          (<><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></>),
  zap:           (<><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></>),
  clock:         (<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>),
  helios:        (<><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1l2.1-2.1M17 7l2.1-2.1"/></>),
};

/* ─── Avatar ─── */
function Avatar({ userId, member, size = 'md', className = '' }) {
  const m = member || (window.TINYPM_DATA.MEMBERS.find(u => u.id === userId));
  if (!m) {
    return <span className={`avatar avatar-${size} ${className}`} style={{ background: 'hsl(var(--muted))', color: 'hsl(var(--muted-foreground))' }}>?</span>;
  }
  return (
    <span
      className={`avatar avatar-${size} ${className}`}
      style={{ background: m.color, color: m.textDark ? '#1e293b' : '#ffffff' }}
      title={m.name}
    >
      {m.initials}
    </span>
  );
}

function AvatarStack({ userIds, size = 'sm', max = 4 }) {
  const shown = userIds.slice(0, max);
  const extra = userIds.length - shown.length;
  return (
    <span className="avatar-stack flex items-center">
      {shown.map(id => <Avatar key={id} userId={id} size={size} />)}
      {extra > 0 && (
        <span
          className={`avatar avatar-${size}`}
          style={{ background: 'hsl(var(--muted))', color: 'hsl(var(--muted-foreground))', border: '1px solid hsl(var(--border))' }}
        >+{extra}</span>
      )}
    </span>
  );
}

/* ─── Status badge ─── */
const STATUS_META = {
  todo:        { label: 'To Do',       cls: 'badge-todo'     },
  in_progress: { label: 'In Progress', cls: 'badge-progress' },
  done:        { label: 'Done',        cls: 'badge-done'     },
  overdue:     { label: 'Overdue',     cls: 'badge-overdue'  },
};

function StatusBadge({ status, withDot = true }) {
  const m = STATUS_META[status] || STATUS_META.todo;
  return (
    <span className={`badge ${m.cls}`}>
      {withDot && <span className="badge-dot" />}
      {m.label}
    </span>
  );
}

/* ─── Date helpers / due date label ─── */
function formatDueDate(iso, todayStr) {
  if (!iso) return null;
  const due = new Date(iso + 'T00:00:00');
  const today = new Date(todayStr + 'T00:00:00');
  const days = Math.round((due - today) / 86400000);
  const sameYear = due.getFullYear() === today.getFullYear();
  const fmt = (d) => d.toLocaleDateString('en-US', {
    month: 'short', day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  });
  if (days === 0) return { label: 'Today',     overdue: false, soon: true };
  if (days === 1) return { label: 'Tomorrow',  overdue: false, soon: true };
  if (days === -1) return { label: 'Yesterday', overdue: true, soon: false };
  if (days < -1)  return { label: fmt(due),    overdue: true, soon: false };
  if (days < 7)   return { label: fmt(due),    overdue: false, soon: true };
  return { label: fmt(due), overdue: false, soon: false };
}

function isOverdue(task, todayStr) {
  if (!task.due || task.status === 'done') return false;
  return task.due < todayStr;
}

function derivedStatus(task, todayStr) {
  return isOverdue(task, todayStr) ? 'overdue' : task.status;
}

/* ─── Button ─── */
function Button({ variant = 'primary', size, icon, children, className = '', ...props }) {
  const sizeCls = size ? `btn-${size}` : '';
  return (
    <button className={`btn btn-${variant} ${sizeCls} ${className}`} {...props}>
      {icon && <Icon name={icon} size={size === 'sm' ? 13 : 15} />}
      {children}
    </button>
  );
}

function IconButton({ name, size = 16, label, className = '', ...props }) {
  return (
    <button className={`btn btn-ghost btn-icon-sm ${className}`} aria-label={label} title={label} {...props}>
      <Icon name={name} size={size} />
    </button>
  );
}

/* ─── Checkbox ─── */
function Checkbox({ checked, onChange, onClick }) {
  return (
    <button
      type="button"
      className={`checkbox ${checked ? 'checked' : ''}`}
      onClick={(e) => { e.stopPropagation(); onChange?.(!checked); onClick?.(e); }}
      aria-checked={checked}
    >
      {checked && <Icon name="check" size={12} strokeWidth={3} />}
    </button>
  );
}

/* ─── Project glyph ─── */
function ProjectGlyph({ project, size = 36 }) {
  return (
    <span
      className="project-icon"
      style={{
        width: size, height: size, borderRadius: size * 0.25,
        background: project.color,
        color: project.glyphDark ? '#1e293b' : '#ffffff',
        fontSize: size * 0.48,
      }}
    >
      {project.glyph}
    </span>
  );
}

Object.assign(window, {
  Icon, Avatar, AvatarStack, StatusBadge, Button, IconButton, Checkbox, ProjectGlyph,
  STATUS_META, formatDueDate, isOverdue, derivedStatus,
});
