/* Screen components: ProjectsScreen, ListScreen, BoardScreen, MyTasksScreen */

const { useState: useStateScr, useMemo: useMemoScr } = React;

/* ─────────────────────────────────────────────
   Projects (workspace home)
───────────────────────────────────────────── */
function ProjectsScreen({ projects, tasks, todayStr, onOpenProject }) {
  return (
    <div className="page">
      <header className="mb-8" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24 }}>
        <div>
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">5 active projects across the studio. Pick one to dive in.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" icon="archive" size="sm">Archived</Button>
          <Button variant="primary" icon="plus">New project</Button>
        </div>
      </header>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: 16,
      }}>
        {projects.map(p => {
          const projTasks = tasks.filter(t => t.projectId === p.id);
          const total = projTasks.length;
          const counts = {
            todo:        projTasks.filter(t => t.status === 'todo').length,
            in_progress: projTasks.filter(t => t.status === 'in_progress').length,
            done:        projTasks.filter(t => t.status === 'done').length,
          };
          const overdue = projTasks.filter(t => isOverdue(t, todayStr)).length;
          const assigneeIds = Array.from(new Set(projTasks.map(t => t.assignee).filter(Boolean)));

          const pct = (n) => total === 0 ? 0 : (n / total) * 100;

          return (
            <div key={p.id} className="project-card" onClick={() => onOpenProject(p.id)}>
              <div className="flex items-center gap-3">
                <ProjectGlyph project={p} />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div className="font-serif truncate" style={{ fontSize: 16, fontWeight: 600 }}>{p.name}</div>
                  <div className="truncate text-muted" style={{ fontSize: 12, marginTop: 2 }}>
                    {p.description}
                  </div>
                </div>
                <button
                  className="btn btn-ghost btn-icon-sm"
                  onClick={(e) => { e.stopPropagation(); }}
                  title="More"
                >
                  <Icon name="more" size={16} />
                </button>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2" style={{ fontSize: 11.5, color: 'hsl(var(--muted-foreground))' }}>
                  <span>{counts.done} of {total} done</span>
                  <span>{Math.round((counts.done / Math.max(total, 1)) * 100)}%</span>
                </div>
                <div className="project-progress" title={`${counts.done}/${total} done · ${counts.in_progress} in progress · ${counts.todo} to do`}>
                  <span style={{ width: `${pct(counts.done)}%`,        background: 'hsl(var(--status-done-fg))' }} />
                  <span style={{ width: `${pct(counts.in_progress)}%`, background: 'hsl(var(--status-progress-fg))' }} />
                  <span style={{ width: `${pct(counts.todo)}%`,        background: 'hsl(var(--status-todo-fg))' }} />
                </div>
              </div>

              <div className="flex items-center justify-between" style={{ marginTop: 'auto' }}>
                <div className="flex items-center gap-2" style={{ fontSize: 11.5 }}>
                  <span className="badge badge-progress" title="In progress">
                    <span className="badge-dot" />
                    {counts.in_progress}
                  </span>
                  {overdue > 0 && (
                    <span className="badge badge-overdue" title="Overdue">
                      <span className="badge-dot" />
                      {overdue} overdue
                    </span>
                  )}
                </div>
                <AvatarStack userIds={assigneeIds} size="sm" max={4} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   List view — table of tasks
───────────────────────────────────────────── */
function ListScreen({ project, tasks, todayStr, onOpenTask, onToggleDone }) {
  const projTasks = tasks
    .filter(t => t.projectId === project.id)
    .slice() // sort: in_progress, todo, done; within group by due date asc nulls last
    .sort((a, b) => {
      const order = { in_progress: 0, todo: 1, done: 2 };
      if (order[a.status] !== order[b.status]) return order[a.status] - order[b.status];
      if (!a.due && b.due) return 1;
      if (a.due && !b.due) return -1;
      if (!a.due && !b.due) return 0;
      return a.due.localeCompare(b.due);
    });

  // Group by status section
  const sections = [
    { key: 'in_progress', label: 'In Progress', items: projTasks.filter(t => t.status === 'in_progress') },
    { key: 'todo',        label: 'To Do',       items: projTasks.filter(t => t.status === 'todo') },
    { key: 'done',        label: 'Done',        items: projTasks.filter(t => t.status === 'done') },
  ];

  return (
    <div className="page">
      <header className="mb-6" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24 }}>
        <div>
          <h1 className="page-title">{project.name}</h1>
          <p className="page-subtitle">{project.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" icon="filter" size="sm">Filter</Button>
          <Button variant="ghost" icon="sort"   size="sm">Sort</Button>
          <Button variant="primary" icon="plus">New task</Button>
        </div>
      </header>

      <div className="card" style={{ overflow: 'hidden', padding: 0 }}>
        <div className="task-row-header">
          <span></span>
          <span>Task</span>
          <span>Assignee</span>
          <span>Status</span>
          <span>Due</span>
        </div>

        {sections.map(section => section.items.length > 0 && (
          <React.Fragment key={section.key}>
            <div style={{
              padding: '10px 16px 6px',
              fontSize: 11.5, fontWeight: 600,
              color: 'hsl(var(--muted-foreground))',
              background: 'hsl(var(--muted) / 0.4)',
              borderBottom: '1px solid hsl(var(--border))',
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <Icon name="chevronDown" size={12} />
              <span>{section.label}</span>
              <span style={{ fontWeight: 500, opacity: 0.7 }}>{section.items.length}</span>
            </div>

            {section.items.map(task => {
              const due = formatDueDate(task.due, todayStr);
              const overdue = isOverdue(task, todayStr);
              const member = window.TINYPM_DATA.MEMBERS.find(u => u.id === task.assignee);
              return (
                <div key={task.id} className="task-row" onClick={() => onOpenTask(task.id)}>
                  <Checkbox checked={task.status === 'done'} onChange={() => onToggleDone(task.id)} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{
                      fontSize: 14, fontWeight: 500,
                      color: 'hsl(var(--foreground))',
                      textDecoration: task.status === 'done' ? 'line-through' : 'none',
                      opacity: task.status === 'done' ? 0.6 : 1,
                    }}>
                      {task.title}
                    </div>
                    <div className="text-muted font-mono" style={{ fontSize: 10.5, marginTop: 2 }}>
                      {task.id}
                    </div>
                  </div>
                  <div className="flex items-center gap-2" style={{ fontSize: 13 }}>
                    {member ? (
                      <>
                        <Avatar member={member} size="sm" />
                        <span className="truncate">{member.name.split(' ')[0]}</span>
                      </>
                    ) : (
                      <span className="text-muted">Unassigned</span>
                    )}
                  </div>
                  <StatusBadge status={overdue ? 'overdue' : task.status} />
                  <div style={{ fontSize: 13 }}>
                    {due ? (
                      <span style={{
                        color: due.overdue ? 'hsl(var(--status-overdue-fg))'
                              : due.soon  ? 'hsl(var(--status-progress-fg))'
                              : 'hsl(var(--foreground))',
                        fontWeight: due.overdue || due.soon ? 500 : 400,
                      }}>
                        {due.label}
                      </span>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </div>
                </div>
              );
            })}
          </React.Fragment>
        ))}

        {/* Quick-add row */}
        <button
          className="task-row"
          style={{
            border: 'none', background: 'transparent',
            color: 'hsl(var(--muted-foreground))',
            cursor: 'pointer', textAlign: 'left',
            fontFamily: 'inherit', fontSize: 13,
            width: '100%',
          }}
        >
          <Icon name="plus" size={14} />
          <span>Add task…</span>
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Board view — Kanban with drag-drop
───────────────────────────────────────────── */
function BoardScreen({ project, tasks, todayStr, onOpenTask, onChangeStatus }) {
  const [dragOver, setDragOver] = useStateScr(null);
  const [draggingId, setDraggingId] = useStateScr(null);

  const projTasks = tasks.filter(t => t.projectId === project.id);
  const columns = [
    { key: 'todo',        label: 'To Do',       cls: 'col-todo'     },
    { key: 'in_progress', label: 'In Progress', cls: 'col-progress' },
    { key: 'done',        label: 'Done',        cls: 'col-done'     },
  ];

  const onDragStart = (e, taskId) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', taskId);
    setDraggingId(taskId);
  };
  const onDragEnd = () => { setDraggingId(null); setDragOver(null); };

  const onDragOver = (e, status) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOver !== status) setDragOver(status);
  };
  const onDrop = (e, status) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    if (id) onChangeStatus(id, status);
    setDragOver(null);
    setDraggingId(null);
  };

  return (
    <div className="page" style={{ paddingBottom: 32 }}>
      <header className="mb-6" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24 }}>
        <div>
          <h1 className="page-title">{project.name}</h1>
          <p className="page-subtitle">{project.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" icon="filter" size="sm">Filter</Button>
          <div className="flex items-center gap-2 text-muted" style={{ fontSize: 12 }}>
            <AvatarStack
              userIds={Array.from(new Set(projTasks.map(t => t.assignee).filter(Boolean)))}
              size="sm" max={5}
            />
          </div>
          <Button variant="primary" icon="plus">New task</Button>
        </div>
      </header>

      <div className="kanban">
        {columns.map(col => {
          const items = projTasks.filter(t => t.status === col.key);
          return (
            <div
              key={col.key}
              className={`kanban-column ${col.cls} ${dragOver === col.key ? 'drop-active' : ''}`}
              onDragOver={(e) => onDragOver(e, col.key)}
              onDragLeave={() => setDragOver(null)}
              onDrop={(e) => onDrop(e, col.key)}
            >
              <div className="kanban-column-header">
                <span className="kanban-column-title">{col.label}</span>
                <span className="kanban-column-count">{items.length}</span>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: 2 }}>
                  <IconButton name="plus" label="Add task" size={14} />
                </div>
              </div>
              <div className="kanban-list">
                {items.map(task => {
                  const overdue = isOverdue(task, todayStr);
                  const due = formatDueDate(task.due, todayStr);
                  const member = window.TINYPM_DATA.MEMBERS.find(u => u.id === task.assignee);
                  return (
                    <div
                      key={task.id}
                      className={`kanban-card ${draggingId === task.id ? 'dragging' : ''}`}
                      draggable
                      onDragStart={(e) => onDragStart(e, task.id)}
                      onDragEnd={onDragEnd}
                      onClick={() => onOpenTask(task.id)}
                    >
                      <p className="kanban-card-title">{task.title}</p>
                      <div className="kanban-card-meta">
                        <div className="flex items-center gap-2">
                          <span className="kanban-card-id">{task.id}</span>
                          {due && (
                            <span style={{
                              fontSize: 11,
                              color: overdue ? 'hsl(var(--status-overdue-fg))'
                                    : due.soon ? 'hsl(var(--status-progress-fg))'
                                    : 'hsl(var(--muted-foreground))',
                              fontWeight: overdue || due.soon ? 500 : 400,
                              display: 'inline-flex', alignItems: 'center', gap: 4,
                            }}>
                              <Icon name="calendar" size={11} />
                              {due.label}
                            </span>
                          )}
                        </div>
                        {member ? <Avatar member={member} size="sm" /> : <span style={{ width: 22 }} />}
                      </div>
                    </div>
                  );
                })}
                <button className="kanban-add">
                  <Icon name="plus" size={13} />
                  Add task
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   My Tasks — cross-project for current user
───────────────────────────────────────────── */
function MyTasksScreen({ projects, tasks, todayStr, currentUserId, onOpenTask, onToggleDone }) {
  const me = window.TINYPM_DATA.MEMBERS.find(u => u.id === currentUserId);
  const mine = tasks.filter(t => t.assignee === currentUserId);
  const projectById = Object.fromEntries(projects.map(p => [p.id, p]));

  const buckets = [
    { key: 'overdue',  label: 'Overdue',  items: mine.filter(t => isOverdue(t, todayStr)) },
    { key: 'today',    label: 'Today',    items: mine.filter(t => t.due === todayStr && t.status !== 'done') },
    { key: 'thisWeek', label: 'This week',items: mine.filter(t => {
        if (!t.due || t.status === 'done') return false;
        if (isOverdue(t, todayStr)) return false;
        if (t.due === todayStr) return false;
        const due = new Date(t.due + 'T00:00:00');
        const today = new Date(todayStr + 'T00:00:00');
        const days = Math.round((due - today) / 86400000);
        return days > 0 && days <= 7;
      }) },
    { key: 'later',    label: 'Later',    items: mine.filter(t => {
        if (!t.due || t.status === 'done') return t.status !== 'done' && !t.due;
        if (isOverdue(t, todayStr)) return false;
        const due = new Date(t.due + 'T00:00:00');
        const today = new Date(todayStr + 'T00:00:00');
        const days = Math.round((due - today) / 86400000);
        return days > 7;
      }) },
    { key: 'done',     label: 'Recently done', items: mine.filter(t => t.status === 'done').slice(0, 5) },
  ];

  const openCount = mine.filter(t => t.status !== 'done').length;
  const overdueCount = mine.filter(t => isOverdue(t, todayStr)).length;
  const todayCount = mine.filter(t => t.due === todayStr && t.status !== 'done').length;

  return (
    <div className="page-narrow">
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-1" style={{ fontSize: 13, color: 'hsl(var(--muted-foreground))' }}>
          <Icon name="inbox" size={14} /> Workspace · Helios Studio
        </div>
        <h1 className="page-title" style={{ fontSize: 28 }}>Good afternoon, {me.name.split(' ')[0]}.</h1>
        <p className="page-subtitle">
          You have <strong style={{ color: 'hsl(var(--foreground))' }}>{openCount}</strong> open task{openCount === 1 ? '' : 's'}
          {overdueCount > 0 && <> · <span style={{ color: 'hsl(var(--status-overdue-fg))' }}>{overdueCount} overdue</span></>}
          {todayCount > 0 && <> · <span style={{ color: 'hsl(var(--status-progress-fg))' }}>{todayCount} due today</span></>}.
        </p>
      </header>

      <div className="flex flex-col gap-6">
        {buckets.map(bucket => bucket.items.length > 0 && (
          <section key={bucket.key}>
            <div className="flex items-center gap-2 mb-2" style={{ paddingLeft: 4 }}>
              <h2 className="section-title">{bucket.label}</h2>
              <span className="text-muted" style={{ fontSize: 13, fontWeight: 500 }}>{bucket.items.length}</span>
            </div>
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              {bucket.items.map((task, i) => {
                const due = formatDueDate(task.due, todayStr);
                const overdue = isOverdue(task, todayStr);
                const proj = projectById[task.projectId];
                return (
                  <div
                    key={task.id}
                    className="task-row"
                    style={{ gridTemplateColumns: '28px 1fr 160px 110px 110px' }}
                    onClick={() => onOpenTask(task.id)}
                  >
                    <Checkbox checked={task.status === 'done'} onChange={() => onToggleDone(task.id)} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{
                        fontSize: 14, fontWeight: 500,
                        textDecoration: task.status === 'done' ? 'line-through' : 'none',
                        opacity: task.status === 'done' ? 0.55 : 1,
                      }}>
                        {task.title}
                      </div>
                      <div className="text-muted font-mono" style={{ fontSize: 10.5, marginTop: 2 }}>
                        {task.id}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 truncate" style={{ fontSize: 13 }}>
                      <span style={{ width: 8, height: 8, borderRadius: 2, background: proj.color, flexShrink: 0 }} />
                      <span className="truncate">{proj.name}</span>
                    </div>
                    <StatusBadge status={overdue ? 'overdue' : task.status} />
                    <div style={{ fontSize: 13 }}>
                      {due ? (
                        <span style={{
                          color: due.overdue ? 'hsl(var(--status-overdue-fg))'
                                : due.soon  ? 'hsl(var(--status-progress-fg))'
                                : 'hsl(var(--foreground))',
                          fontWeight: due.overdue || due.soon ? 500 : 400,
                        }}>
                          {due.label}
                        </span>
                      ) : <span className="text-muted">—</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { ProjectsScreen, ListScreen, BoardScreen, MyTasksScreen });
