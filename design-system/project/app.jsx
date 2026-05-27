/* App root — routing + theme + task state */

const { useState: useStateApp, useEffect: useEffectApp, useMemo: useMemoApp } = React;

function App() {
  const D = window.TINYPM_DATA;
  const todayStr = D.TODAY.toISOString().slice(0, 10);

  // Tasks state (mutable in-memory so drag-drop, status changes, etc. persist within session)
  const [tasks, setTasks] = useStateApp(D.TASKS);

  // Routing
  const [route, setRoute] = useStateApp(() => {
    try {
      const stored = localStorage.getItem('tinypm.route');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return { name: 'projects' };
  });
  useEffectApp(() => {
    try { localStorage.setItem('tinypm.route', JSON.stringify(route)); } catch (e) {}
  }, [route]);

  function navigate(next) {
    setOpenTaskId(null);
    setRoute(next);
  }

  // Theme
  const [theme, setTheme] = useStateApp(() => {
    try { return localStorage.getItem('tinypm.theme') || 'light'; } catch (e) { return 'light'; }
  });
  useEffectApp(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try { localStorage.setItem('tinypm.theme', theme); } catch (e) {}
  }, [theme]);
  function toggleTheme() { setTheme(t => t === 'dark' ? 'light' : 'dark'); }

  // Task drawer
  const [openTaskId, setOpenTaskId] = useStateApp(null);
  const openTask = openTaskId ? tasks.find(t => t.id === openTaskId) : null;
  const openTaskProject = openTask ? D.PROJECTS.find(p => p.id === openTask.projectId) : null;

  // Mutators
  function updateTask(id, patch) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...patch } : t));
  }
  function changeStatus(id, status) { updateTask(id, { status }); }
  function changeAssignee(id, assignee) { updateTask(id, { assignee }); }
  function toggleDone(id) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'done' ? 'todo' : 'done' } : t));
  }

  // Current project (for project routes)
  const projectId = route.projectId;
  const project = projectId ? D.PROJECTS.find(p => p.id === projectId) : null;

  // Render current screen
  let screen = null;
  if (route.name === 'dashboard') {
    screen = (
      <MyTasksScreen
        projects={D.PROJECTS}
        tasks={tasks}
        todayStr={todayStr}
        currentUserId={D.CURRENT_USER_ID}
        onOpenTask={setOpenTaskId}
        onToggleDone={toggleDone}
      />
    );
  } else if (route.name === 'projects' || !route.name) {
    screen = (
      <ProjectsScreen
        projects={D.PROJECTS}
        tasks={tasks}
        todayStr={todayStr}
        onOpenProject={(id) => setRoute({ name: 'project-board', projectId: id })}
      />
    );
  } else if (route.name === 'project-list' && project) {
    screen = (
      <ListScreen
        project={project}
        tasks={tasks}
        todayStr={todayStr}
        onOpenTask={setOpenTaskId}
        onToggleDone={toggleDone}
      />
    );
  } else if (route.name === 'project-board' && project) {
    screen = (
      <BoardScreen
        project={project}
        tasks={tasks}
        todayStr={todayStr}
        onOpenTask={setOpenTaskId}
        onChangeStatus={changeStatus}
      />
    );
  } else if (route.name === 'settings' || route.name === 'billing') {
    screen = (
      <div className="page" style={{ maxWidth: 720 }}>
        <h1 className="page-title">{route.name === 'settings' ? 'Settings' : 'Billing'}</h1>
        <p className="page-subtitle">
          Not part of this exploration — focused on Projects, List, Board, My Tasks, and Task detail.
        </p>
        <div className="card mt-6" style={{ padding: 24, textAlign: 'center' }}>
          <Icon name={route.name === 'settings' ? 'settings' : 'creditCard'} size={32} className="text-muted" />
          <p className="text-muted mt-2" style={{ fontSize: 13 }}>Placeholder</p>
        </div>
      </div>
    );
  } else {
    // Fallback: route refers to a project that no longer exists, etc.
    screen = (
      <ProjectsScreen
        projects={D.PROJECTS} tasks={tasks} todayStr={todayStr}
        onOpenProject={(id) => setRoute({ name: 'project-board', projectId: id })}
      />
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        route={route} navigate={navigate}
        projects={D.PROJECTS} tasks={tasks}
        currentUserId={D.CURRENT_USER_ID}
      />
      <Topbar
        route={route} navigate={navigate}
        theme={theme} toggleTheme={toggleTheme}
        project={project}
      />
      <main className="app-main" data-screen-label={
        route.name === 'dashboard' ? 'Dashboard — My Tasks' :
        route.name === 'projects' ? 'Projects' :
        route.name === 'project-list' && project ? `${project.name} — List` :
        route.name === 'project-board' && project ? `${project.name} — Board` :
        route.name
      }>
        {screen}
      </main>

      <TaskDrawer
        task={openTask}
        project={openTaskProject}
        todayStr={todayStr}
        onClose={() => setOpenTaskId(null)}
        onUpdate={updateTask}
        onChangeStatus={changeStatus}
        onChangeAssignee={changeAssignee}
      />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
