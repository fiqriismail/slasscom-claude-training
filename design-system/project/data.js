/* Seed data — Helios Studio (small design+build agency) */

const TODAY = new Date('2026-05-27'); // pinned for deterministic "today"
function daysFromToday(n) {
  const d = new Date(TODAY);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10); // YYYY-MM-DD
}

const WORKSPACE = {
  id: 'ws_helios',
  name: 'Helios Studio',
  plan: 'starter',
  members: 6,
};

const MEMBERS = [
  { id: 'u_maya',   name: 'Maya Chen',     initials: 'MC', color: '#38a3c8', role: 'admin'  },
  { id: 'u_sam',    name: 'Sam Park',      initials: 'SP', color: '#a855f7', role: 'member' },
  { id: 'u_alex',   name: 'Alex Rivera',   initials: 'AR', color: '#22c55e', role: 'member' },
  { id: 'u_jordan', name: 'Jordan Kim',    initials: 'JK', color: '#f97316', role: 'member' },
  { id: 'u_priya',  name: 'Priya Shah',    initials: 'PS', color: '#fbbf24', role: 'member', textDark: true },
  { id: 'u_ben',    name: 'Ben Ortiz',     initials: 'BO', color: '#0e7490', role: 'member' },
];

const CURRENT_USER_ID = 'u_maya';

const PROJECTS = [
  {
    id: 'p_acme', name: 'Acme Bakery — Rebrand',
    description: 'Identity refresh, packaging system, and small marketing site.',
    color: '#38a3c8', glyph: 'A',
  },
  {
    id: 'p_northwind', name: 'Northwind Mobile App',
    description: 'Native iOS + Android shopping app with subscription tier.',
    color: '#a855f7', glyph: 'N',
  },
  {
    id: 'p_lumen', name: 'Lumen Marketing Site',
    description: 'SaaS marketing site redesign — five core pages plus blog.',
    color: '#22c55e', glyph: 'L',
  },
  {
    id: 'p_pinecone', name: 'Pinecone Onboarding',
    description: 'Refresh the new-user onboarding flow for B2B SaaS.',
    color: '#f97316', glyph: 'P',
  },
  {
    id: 'p_internal', name: 'Internal — Q3 OKRs',
    description: 'Team OKRs, hiring goals, and operational improvements.',
    color: '#fbbf24', glyph: 'Q', glyphDark: true,
  },
];

const TASKS = [
  // Acme Bakery
  { id: 'ACM-1',  projectId: 'p_acme', title: 'Finalise logotype direction (3 options)', status: 'done',        assignee: 'u_sam',    due: daysFromToday(-6), description: 'Three logotype directions presented to client; agreed direction is the warm serif with the wheat mark.' },
  { id: 'ACM-2',  projectId: 'p_acme', title: 'Build packaging mockups for sourdough range', status: 'in_progress', assignee: 'u_sam', due: daysFromToday(2),  description: 'Six SKUs — paper bag, sticker, label. Use the new mark + ochre + cream.' },
  { id: 'ACM-3',  projectId: 'p_acme', title: 'Source artisan paper stock samples', status: 'todo',         assignee: 'u_priya',  due: daysFromToday(5),  description: '' },
  { id: 'ACM-4',  projectId: 'p_acme', title: 'Draft brand guidelines outline', status: 'todo',             assignee: 'u_maya',   due: daysFromToday(9),  description: '' },
  { id: 'ACM-5',  projectId: 'p_acme', title: 'Schedule photoshoot at the bakery', status: 'in_progress',   assignee: 'u_priya',  due: daysFromToday(-2), description: 'Photographer confirmed for next Wednesday. Need shotlist.' },
  { id: 'ACM-6',  projectId: 'p_acme', title: 'Marketing site — pick CMS', status: 'todo',                  assignee: 'u_alex',   due: daysFromToday(14), description: '' },
  { id: 'ACM-7',  projectId: 'p_acme', title: 'Present brand exploration round 1', status: 'done',          assignee: 'u_sam',    due: daysFromToday(-12), description: '' },

  // Northwind Mobile App
  { id: 'NWD-1',  projectId: 'p_northwind', title: 'User research synthesis — 8 interviews',  status: 'done',        assignee: 'u_jordan', due: daysFromToday(-10), description: '' },
  { id: 'NWD-2',  projectId: 'p_northwind', title: 'Information architecture v2',             status: 'done',        assignee: 'u_maya',   due: daysFromToday(-3),  description: '' },
  { id: 'NWD-3',  projectId: 'p_northwind', title: 'Hi-fi mockups — onboarding screens',      status: 'in_progress', assignee: 'u_jordan', due: daysFromToday(1),   description: 'Welcome, email/SSO, two preference questions, success screen.' },
  { id: 'NWD-4',  projectId: 'p_northwind', title: 'Tap target audit on product detail',      status: 'in_progress', assignee: 'u_alex',   due: daysFromToday(3),   description: '' },
  { id: 'NWD-5',  projectId: 'p_northwind', title: 'Component library — buttons + inputs',    status: 'todo',        assignee: 'u_jordan', due: daysFromToday(7),   description: '' },
  { id: 'NWD-6',  projectId: 'p_northwind', title: 'Subscription tier paywall designs',       status: 'todo',        assignee: 'u_maya',   due: daysFromToday(10),  description: '' },
  { id: 'NWD-7',  projectId: 'p_northwind', title: 'Native swipe-back gesture investigation', status: 'todo',        assignee: 'u_alex',   due: daysFromToday(12),  description: '' },
  { id: 'NWD-8',  projectId: 'p_northwind', title: 'Set up Sentry + Crashlytics',             status: 'todo',        assignee: 'u_ben',    due: daysFromToday(15),  description: '' },
  { id: 'NWD-9',  projectId: 'p_northwind', title: 'App icon + splash exploration',           status: 'in_progress', assignee: 'u_sam',    due: daysFromToday(-1),  description: '' },

  // Lumen Marketing
  { id: 'LMN-1',  projectId: 'p_lumen', title: 'Wireframe homepage + pricing',          status: 'done',        assignee: 'u_maya',   due: daysFromToday(-8), description: '' },
  { id: 'LMN-2',  projectId: 'p_lumen', title: 'Copy review with founder',              status: 'in_progress', assignee: 'u_maya',   due: daysFromToday(2),  description: 'First pass copy across all five pages; founder to review by Friday.' },
  { id: 'LMN-3',  projectId: 'p_lumen', title: 'Build hero + feature blocks (Next.js)', status: 'in_progress', assignee: 'u_ben',    due: daysFromToday(4),  description: '' },
  { id: 'LMN-4',  projectId: 'p_lumen', title: 'CMS integration — Sanity',              status: 'todo',        assignee: 'u_ben',    due: daysFromToday(8),  description: '' },
  { id: 'LMN-5',  projectId: 'p_lumen', title: 'SEO sweep — titles, meta, OG images',   status: 'todo',        assignee: 'u_priya',  due: daysFromToday(11), description: '' },
  { id: 'LMN-6',  projectId: 'p_lumen', title: 'Blog template + first 3 posts',         status: 'todo',        assignee: 'u_priya',  due: daysFromToday(16), description: '' },

  // Pinecone Onboarding
  { id: 'PIN-1',  projectId: 'p_pinecone', title: 'Audit current onboarding funnel',  status: 'done',        assignee: 'u_jordan', due: daysFromToday(-14), description: '' },
  { id: 'PIN-2',  projectId: 'p_pinecone', title: 'Define activation moment + metric', status: 'in_progress', assignee: 'u_maya',   due: daysFromToday(0),   description: '' },
  { id: 'PIN-3',  projectId: 'p_pinecone', title: 'Storyboard new flow — 3 variants',  status: 'todo',        assignee: 'u_jordan', due: daysFromToday(6),   description: '' },
  { id: 'PIN-4',  projectId: 'p_pinecone', title: 'Empty-state copy review',           status: 'todo',        assignee: 'u_priya',  due: daysFromToday(13),  description: '' },

  // Internal — Q3 OKRs
  { id: 'INT-1',  projectId: 'p_internal', title: 'Draft Q3 company OKRs', status: 'in_progress', assignee: 'u_maya', due: daysFromToday(1),   description: '' },
  { id: 'INT-2',  projectId: 'p_internal', title: 'Hire — senior product designer', status: 'todo',  assignee: 'u_maya', due: daysFromToday(20), description: '' },
  { id: 'INT-3',  projectId: 'p_internal', title: 'Update agency capabilities deck', status: 'todo', assignee: 'u_sam',  due: daysFromToday(17), description: '' },
];

const COMMENTS_BY_TASK = {
  'ACM-2': [
    { id: 'c1', authorId: 'u_maya',  body: 'Love the sticker direction — can we try one with the wheat mark embossed instead of printed?', when: 'Yesterday at 4:12pm' },
    { id: 'c2', authorId: 'u_sam',   body: 'Yes, working that up now. Should have it by tomorrow morning.', when: 'Yesterday at 5:48pm' },
    { id: 'c3', authorId: 'u_priya', body: 'I have paper stock samples coming Thursday — will bring them in so we can spec the right weight.', when: 'Today at 9:02am' },
  ],
  'NWD-3': [
    { id: 'c1', authorId: 'u_maya',   body: 'Onboarding looks great. One thing: the preference step feels heavy with both questions on one screen — should we split?', when: '2 days ago' },
    { id: 'c2', authorId: 'u_jordan', body: 'Good call. Splitting it gives us a chance to add the little progress dots which makes it feel lighter.', when: '2 days ago' },
  ],
  'LMN-2': [
    { id: 'c1', authorId: 'u_ben',  body: 'Hero copy reads well. Pricing page section header is still a little dense — three commas in one sentence.', when: 'Today at 11:30am' },
  ],
};

window.TINYPM_DATA = {
  TODAY, daysFromToday,
  WORKSPACE, MEMBERS, CURRENT_USER_ID, PROJECTS, TASKS, COMMENTS_BY_TASK,
};
