/* Task detail drawer — slides in from right */

const { useState: useStateDr, useEffect: useEffectDr } = React;

function TaskDrawer({ task, project, todayStr, onClose, onUpdate, onChangeStatus, onChangeAssignee }) {
  const [open, setOpen] = useStateDr(false);
  const [commentDraft, setCommentDraft] = useStateDr('');
  const [editTitle, setEditTitle] = useStateDr(false);
  const [titleDraft, setTitleDraft] = useStateDr('');

  // Animate open after mount (so transform transition runs)
  useEffectDr(() => {
    if (task) {
      const t = setTimeout(() => setOpen(true), 10);
      setTitleDraft(task?.title || '');
      return () => clearTimeout(t);
    } else {
      setOpen(false);
    }
  }, [task?.id]);

  // ESC closes
  useEffectDr(() => {
    if (!task) return;
    const onKey = (e) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [task]);

  function handleClose() {
    setOpen(false);
    setTimeout(onClose, 260);
  }

  if (!task) return null;

  const member = window.TINYPM_DATA.MEMBERS.find(u => u.id === task.assignee);
  const due = formatDueDate(task.due, todayStr);
  const overdue = isOverdue(task, todayStr);
  const comments = window.TINYPM_DATA.COMMENTS_BY_TASK[task.id] || [];

  function commitTitle() {
    if (titleDraft.trim() && titleDraft !== task.title) {
      onUpdate(task.id, { title: titleDraft.trim() });
    } else {
      setTitleDraft(task.title);
    }
    setEditTitle(false);
  }

  return (
    <>
      <div className={`drawer-backdrop ${open ? 'open' : ''}`} onClick={handleClose} />
      <aside className={`drawer ${open ? 'open' : ''}`} role="dialog" aria-label="Task detail">
        <div className="drawer-header">
          <span className="font-mono text-muted" style={{ fontSize: 12 }}>{task.id}</span>
          <span style={{ width: 4, height: 4, borderRadius: 999, background: 'hsl(var(--border-strong))' }} />
          <div className="flex items-center gap-2 truncate text-muted" style={{ fontSize: 12.5 }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: project.color, flexShrink: 0 }} />
            <span className="truncate">{project.name}</span>
          </div>
          <div style={{ flex: 1 }} />
          <IconButton name="link"  label="Copy link" />
          <IconButton name="more"  label="More" />
          <IconButton name="x"     label="Close" onClick={handleClose} />
        </div>

        <div className="drawer-body">
          {/* Title */}
          {editTitle ? (
            <input
              autoFocus
              className="input"
              style={{ fontSize: 22, fontWeight: 600, fontFamily: 'Lora, Georgia, serif', padding: '8px 10px', marginBottom: 20 }}
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              onBlur={commitTitle}
              onKeyDown={(e) => { if (e.key === 'Enter') commitTitle(); if (e.key === 'Escape') { setTitleDraft(task.title); setEditTitle(false); } }}
            />
          ) : (
            <h1
              className="font-serif"
              style={{
                fontSize: 22, fontWeight: 600, lineHeight: 1.3, letterSpacing: '-0.01em',
                margin: '0 0 20px', cursor: 'text',
              }}
              onClick={() => setEditTitle(true)}
              title="Click to edit"
            >
              {task.title}
            </h1>
          )}

          {/* Meta grid */}
          <div className="drawer-meta-grid">
            <div className="drawer-meta-label">Status</div>
            <div className="flex items-center gap-2">
              <StatusBadge status={overdue ? 'overdue' : task.status} />
              <div className="view-toggle" style={{ padding: 2 }}>
                {['todo','in_progress','done'].map(s => (
                  <button
                    key={s}
                    className={s === task.status ? 'active' : ''}
                    onClick={() => onChangeStatus(task.id, s)}
                    style={{ fontSize: 11.5, padding: '4px 9px' }}
                  >
                    {STATUS_META[s].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="drawer-meta-label">Assignee</div>
            <div>
              <AssigneeSelect
                currentId={task.assignee}
                onSelect={(id) => onChangeAssignee(task.id, id)}
              />
            </div>

            <div className="drawer-meta-label">Due date</div>
            <div>
              {due ? (
                <span className="flex items-center gap-2" style={{
                  fontSize: 13,
                  color: due.overdue ? 'hsl(var(--status-overdue-fg))'
                        : due.soon  ? 'hsl(var(--status-progress-fg))'
                        : 'hsl(var(--foreground))',
                  fontWeight: due.overdue || due.soon ? 500 : 400,
                }}>
                  <Icon name="calendar" size={14} />
                  {due.label}
                  <span className="text-muted font-mono" style={{ fontSize: 11, fontWeight: 400 }}>
                    {task.due}
                  </span>
                </span>
              ) : (
                <button className="btn btn-ghost btn-sm">
                  <Icon name="calendar" size={13} /> Set due date
                </button>
              )}
            </div>

            <div className="drawer-meta-label">Created</div>
            <div className="text-muted" style={{ fontSize: 13 }}>
              by Maya Chen · 12 days ago
            </div>
          </div>

          <div className="divider" style={{ marginBottom: 20 }} />

          {/* Description */}
          <div className="mb-6">
            <div className="drawer-meta-label mb-2">Description</div>
            {task.description ? (
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'hsl(var(--foreground))' }}>
                {task.description}
              </p>
            ) : (
              <p className="text-muted" style={{ margin: 0, fontSize: 13.5, fontStyle: 'italic' }}>
                No description yet. Click to add one…
              </p>
            )}
          </div>

          {/* Comments */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-serif" style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>
                Activity
              </h3>
              <span className="text-muted" style={{ fontSize: 12 }}>
                {comments.length} comment{comments.length === 1 ? '' : 's'}
              </span>
            </div>

            <div style={{ marginTop: 4 }}>
              {comments.map(c => {
                const author = window.TINYPM_DATA.MEMBERS.find(u => u.id === c.authorId);
                return (
                  <div key={c.id} className="comment">
                    <Avatar member={author} size="md" />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="comment-meta">
                        <span className="comment-author">{author?.name}</span>
                        <span className="comment-time">{c.when}</span>
                      </div>
                      <p className="comment-body">{c.body}</p>
                    </div>
                  </div>
                );
              })}
              {comments.length === 0 && (
                <p className="text-muted" style={{ fontSize: 13, fontStyle: 'italic', padding: '8px 0' }}>
                  No comments yet. Be the first to start the conversation.
                </p>
              )}
            </div>

            {/* Composer */}
            <div style={{ marginTop: 16, display: 'flex', gap: 12 }}>
              <Avatar userId={window.TINYPM_DATA.CURRENT_USER_ID} size="md" />
              <div style={{ flex: 1 }}>
                <textarea
                  className="textarea"
                  rows={2}
                  placeholder="Add a comment…"
                  value={commentDraft}
                  onChange={(e) => setCommentDraft(e.target.value)}
                  style={{ resize: 'vertical', minHeight: 64 }}
                />
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-1">
                    <IconButton name="paperclip" label="Attach" />
                    <IconButton name="link"      label="Link" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted" style={{ fontSize: 11 }}>
                      <span className="kbd">⌘</span> + <span className="kbd">↵</span> to send
                    </span>
                    <Button variant="primary" size="sm" disabled={!commentDraft.trim()}>
                      Comment
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

/* Mini popover for assignee selection */
function AssigneeSelect({ currentId, onSelect }) {
  const [open, setOpen] = useStateDr(false);
  const ref = React.useRef(null);
  const member = window.TINYPM_DATA.MEMBERS.find(u => u.id === currentId);

  useEffectDr(() => {
    function onDoc(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
    if (open) document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      <button
        className="btn btn-ghost btn-sm"
        style={{ padding: '4px 10px 4px 4px', gap: 8, fontWeight: 500 }}
        onClick={() => setOpen(o => !o)}
      >
        {member ? (
          <>
            <Avatar member={member} size="sm" />
            <span style={{ fontSize: 13 }}>{member.name}</span>
          </>
        ) : (
          <>
            <span className="avatar avatar-sm" style={{ background: 'hsl(var(--muted))', color: 'hsl(var(--muted-foreground))' }}>?</span>
            <span style={{ fontSize: 13 }}>Unassigned</span>
          </>
        )}
        <Icon name="chevronDown" size={12} />
      </button>

      {open && (
        <div
          className="shadow-sky-md"
          style={{
            position: 'absolute', top: 'calc(100% + 4px)', left: 0, zIndex: 60,
            background: 'hsl(var(--popover))', color: 'hsl(var(--popover-foreground))',
            border: '1px solid hsl(var(--border))', borderRadius: 8,
            minWidth: 220, padding: 4,
          }}
        >
          {window.TINYPM_DATA.MEMBERS.map(m => (
            <button
              key={m.id}
              className="nav-item"
              style={{ margin: 0, width: '100%' }}
              onClick={() => { onSelect(m.id); setOpen(false); }}
            >
              <Avatar member={m} size="sm" />
              <span>{m.name}</span>
              {m.id === currentId && <Icon name="check" size={14} className="text-primary" style={{ marginLeft: 'auto' }} />}
            </button>
          ))}
          <div className="divider" />
          <button
            className="nav-item"
            style={{ margin: 0, width: '100%', color: 'hsl(var(--muted-foreground))' }}
            onClick={() => { onSelect(null); setOpen(false); }}
          >
            <span className="avatar avatar-sm" style={{ background: 'hsl(var(--muted))', color: 'hsl(var(--muted-foreground))' }}>?</span>
            <span>Unassigned</span>
          </button>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { TaskDrawer });
