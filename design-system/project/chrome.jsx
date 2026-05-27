/* Sidebar + Topbar + AppShell */

const { useState: useStateCh, useEffect: useEffectCh } = React;

function Sidebar({ route, navigate, projects, tasks, currentUserId }) {
  const myOpenTasks = tasks.filter(t => t.assignee === currentUserId && t.status !== 'done').length;
  const allProjects = projects.length;

  // Counts per pinned project (open tasks)
  const taskCountByProject = projects.reduce((acc, p) => {
    acc[p.id] = tasks.filter(t => t.projectId === p.id && t.status !== 'done').length;
    return acc;
  }, {});

  const isOn = (name, extra) => route.name === name && (!extra || route.projectId === extra);

  return (
    <aside className="sidebar app-sidebar">
      {/* Workspace switcher */}
      <button
        className="nav-item"
        style={{ margin: '16px 12px 4px', padding: '8px 12px', borderRadius: 8 }}
        onClick={() => {}}
      >
        <span style={{
          width: 28, height: 28, borderRadius: 7,
          background: 'linear-gradient(135deg, #38a3c8, #0e7490)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff',
        }}>
          <Icon name="helios" size={16} strokeWidth={2.2} />
        </span>
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.25, minWidth: 0 }}>
          <span className="font-serif" style={{ fontSize: 14, fontWeight: 600, color: 'hsl(var(--foreground))' }}>
            Helios Studio
          </span>
          <span style={{ fontSize: 11, color: 'hsl(var(--muted-foreground))' }}>
            Starter · 6 members
          </span>
        </span>
        <Icon name="chevronDown" size={14} className="text-muted" style={{ marginLeft: 'auto' }} />
      </button>

      <div className="divider" style={{ margin: '8px 16px' }} />

      {/* Primary nav */}
      <div className="sidebar-section-label">Workspace</div>
      <button className={`nav-item ${isOn('dashboard') ? 'active' : ''}`} onClick={() => navigate({ name: 'dashboard' })}>
        <Icon name="inbox" size={16} />
        My Tasks
        {myOpenTasks > 0 && <span className="nav-count">{myOpenTasks}</span>}
      </button>
      <button className={`nav-item ${isOn('projects') ? 'active' : ''}`} onClick={() => navigate({ name: 'projects' })}>
        <Icon name="layout" size={16} />
        Projects
        <span className="nav-count">{allProjects}</span>
      </button>

      {/* Pinned projects */}
      <div className="sidebar-section-label">Projects</div>
      <div style={{ overflowY: 'auto', flex: 1, paddingBottom: 8 }}>
        {projects.map(p => {
          const active = route.name?.startsWith('project') && route.projectId === p.id;
          const count = taskCountByProject[p.id];
          return (
            <button
              key={p.id}
              className={`nav-item ${active ? 'active' : ''}`}
              onClick={() => navigate({ name: 'project-board', projectId: p.id })}
              title={p.name}
            >
              <span style={{
                width: 8, height: 8, borderRadius: 2,
                background: p.color, flexShrink: 0,
              }} />
              <span className="truncate" style={{ minWidth: 0 }}>{p.name}</span>
              {count > 0 && <span className="nav-count">{count}</span>}
            </button>
          );
        })}
        <button className="nav-item" style={{ color: 'hsl(var(--muted-foreground))' }}>
          <Icon name="plus" size={14} />
          New project
        </button>
      </div>

      {/* Footer nav */}
      <div className="divider" style={{ margin: '8px 16px' }} />
      <button className={`nav-item ${isOn('settings') ? 'active' : ''}`} onClick={() => navigate({ name: 'settings' })}>
        <Icon name="settings" size={16} />
        Settings
      </button>
      <button className={`nav-item ${isOn('billing') ? 'active' : ''}`} onClick={() => navigate({ name: 'billing' })}>
        <Icon name="creditCard" size={16} />
        Billing
      </button>
      <div style={{ padding: '12px 16px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <Avatar userId={currentUserId} size="md" />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div className="truncate" style={{ fontSize: 13, fontWeight: 500 }}>Maya Chen</div>
          <div className="truncate text-muted" style={{ fontSize: 11.5 }}>maya@helios.studio</div>
        </div>
        <IconButton name="more" label="Account menu" />
      </div>
    </aside>
  );
}

function Topbar({ route, navigate, theme, toggleTheme, project }) {
  // Build a breadcrumb / title based on route
  let crumb = null;
  let viewToggle = null;

  if (route.name === 'dashboard') {
    crumb = <span className="font-serif" style={{ fontSize: 16, fontWeight: 600 }}>My Tasks</span>;
  } else if (route.name === 'projects') {
    crumb = <span className="font-serif" style={{ fontSize: 16, fontWeight: 600 }}>Projects</span>;
  } else if (project) {
    crumb = (
      <div className="flex items-center gap-2">
        <button
          className="nav-item"
          style={{ margin: 0, padding: '4px 8px', width: 'auto', color: 'hsl(var(--muted-foreground))', fontSize: 13 }}
          onClick={() => navigate({ name: 'projects' })}
        >
          Projects
        </button>
        <Icon name="chevronRight" size={14} className="text-muted" />
        <span style={{ width: 8, height: 8, borderRadius: 2, background: project.color }} />
        <span className="font-serif" style={{ fontSize: 16, fontWeight: 600 }}>{project.name}</span>
      </div>
    );
    viewToggle = (
      <div className="view-toggle">
        <button
          className={route.name === 'project-list' ? 'active' : ''}
          onClick={() => navigate({ name: 'project-list', projectId: project.id })}
        >
          <Icon name="list" size={14} /> List
        </button>
        <button
          className={route.name === 'project-board' ? 'active' : ''}
          onClick={() => navigate({ name: 'project-board', projectId: project.id })}
        >
          <Icon name="kanban" size={14} /> Board
        </button>
      </div>
    );
  } else if (route.name === 'settings') {
    crumb = <span className="font-serif" style={{ fontSize: 16, fontWeight: 600 }}>Settings</span>;
  } else if (route.name === 'billing') {
    crumb = <span className="font-serif" style={{ fontSize: 16, fontWeight: 600 }}>Billing</span>;
  }

  return (
    <header className="topbar app-topbar">
      {crumb}
      {viewToggle && <div style={{ marginLeft: 24 }}>{viewToggle}</div>}

      <div style={{ flex: 1 }} />

      <div className="search-wrap">
        <Icon name="search" size={14} />
        <input className="search-input" placeholder="Search tasks, projects…" />
        <span className="kbd" style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)' }}>⌘K</span>
      </div>

      <IconButton name="bell" label="Notifications" />
      <IconButton name={theme === 'dark' ? 'sun' : 'moon'} label="Toggle theme" onClick={toggleTheme} />

      <Button variant="primary" size="sm" icon="plus">New task</Button>
    </header>
  );
}

Object.assign(window, { Sidebar, Topbar });
