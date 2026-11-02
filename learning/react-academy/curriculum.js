/* React 19 Learning Academy — curriculum manifest
   One source of truth for navigation, search, progress and dashboards. */
window.REACT_ACADEMY = {
  version: 1,
  storageKey: 'react_academy_v1',

  levels: [
    {
      id: 1,
      file: 'level-1-fundamentals.html',
      label: 'Beginner',
      title: 'React Fundamentals',
      tagline: 'Understand the mental model, then build your first components.',
      time: '8–10 hours',
      outcome: 'Render UI with JSX, split it into components, pass props, handle events and render lists.',
      modules: [
        {
          title: 'Foundations',
          lessons: [
            { id: 'l1-what-is-react', title: 'What is React & how rendering works', mins: 18, diff: 'beginner' },
            { id: 'l1-js-setup', title: 'JavaScript, Vite & project setup', mins: 22, diff: 'beginner' },
            { id: 'l1-jsx-components', title: 'JSX, components, props & children', mins: 24, diff: 'beginner' }
          ]
        },
        {
          title: 'Building screens',
          lessons: [
            { id: 'l1-rendering-events', title: 'Lists, keys, conditions & events', mins: 22, diff: 'beginner' },
            { id: 'l1-styling-project', title: 'Styling, fragments & the first project', mins: 26, diff: 'beginner' }
          ]
        }
      ]
    },
    {
      id: 2,
      file: 'level-2-core.html',
      label: 'Intermediate',
      title: 'React Core Concepts',
      tagline: 'State, effects and data — the daily tools of a React developer.',
      time: '10–12 hours',
      outcome: 'Manage state safely, build validated forms, sync with APIs and extract reusable hooks.',
      modules: [
        {
          title: 'State & forms',
          lessons: [
            { id: 'l2-state', title: 'State, batching & immutability', mins: 26, diff: 'intermediate' },
            { id: 'l2-forms', title: 'Controlled forms & validation', mins: 22, diff: 'intermediate' }
          ]
        },
        {
          title: 'Effects & data',
          lessons: [
            { id: 'l2-effects', title: 'Lifecycle, effects & cleanup', mins: 24, diff: 'intermediate' },
            { id: 'l2-api', title: 'API integration with Fetch & Axios', mins: 26, diff: 'intermediate' },
            { id: 'l2-refs-hooks', title: 'Refs, context, custom hooks & lifting state', mins: 26, diff: 'intermediate' }
          ]
        }
      ]
    },
    {
      id: 3,
      file: 'level-3-advanced.html',
      label: 'Advanced',
      title: 'Advanced React',
      tagline: 'Architect behaviour with reducers, memoisation, boundaries and patterns.',
      time: '12–14 hours',
      outcome: 'Choose the right hook, split code safely, contain failures and compose flexible components.',
      modules: [
        {
          title: 'State architecture',
          lessons: [
            { id: 'l3-reducer-context', title: 'useReducer & advanced Context', mins: 26, diff: 'advanced' },
            { id: 'l3-memoization', title: 'useMemo, useCallback & React.memo', mins: 24, diff: 'advanced' }
          ]
        },
        {
          title: 'Expert hooks & patterns',
          lessons: [
            { id: 'l3-advanced-hooks', title: 'Layout, transition & external-store hooks', mins: 26, diff: 'advanced' },
            { id: 'l3-refs-boundaries', title: 'Refs in React 19, errors & portals', mins: 24, diff: 'advanced' },
            { id: 'l3-patterns-suspense', title: 'Suspense, code splitting & component patterns', mins: 28, diff: 'advanced' }
          ]
        }
      ]
    },
    {
      id: 4,
      file: 'level-4-professional.html',
      label: 'Advanced',
      title: 'Professional React',
      tagline: 'Routing, global state, server state, typed forms and app architecture.',
      time: '14–16 hours',
      outcome: 'Ship a typed, routable, authenticated app with a maintainable folder and data layer.',
      modules: [
        {
          title: 'Navigation & access',
          lessons: [
            { id: 'l4-routing-auth', title: 'React Router v7, nested routes & auth guards', mins: 30, diff: 'advanced' },
            { id: 'l4-state-management', title: 'Redux Toolkit, Zustand & global state', mins: 28, diff: 'advanced' }
          ]
        },
        {
          title: 'Data, types & architecture',
          lessons: [
            { id: 'l4-server-state', title: 'TanStack Query, API services & interceptors', mins: 28, diff: 'advanced' },
            { id: 'l4-forms-ts', title: 'React Hook Form, Zod & TypeScript generics', mins: 30, diff: 'advanced' },
            { id: 'l4-architecture-security', title: 'Folder architecture, env vars & security', mins: 24, diff: 'advanced' }
          ]
        }
      ]
    },
    {
      id: 5,
      file: 'level-5-expert.html',
      label: 'Expert',
      title: 'React 19 & Expert Concepts',
      tagline: 'Actions, Server Components, the compiler and concurrent rendering.',
      time: '10–12 hours',
      outcome: 'Separate React from framework features and reason about modern rendering and performance.',
      modules: [
        {
          title: 'React 19',
          lessons: [
            { id: 'l5-actions', title: 'Actions, useActionState & useOptimistic', mins: 28, diff: 'expert' },
            { id: 'l5-rsc', title: 'Server & Client Components, Server Actions', mins: 28, diff: 'expert' }
          ]
        },
        {
          title: 'Rendering at scale',
          lessons: [
            { id: 'l5-compiler-concurrency', title: 'Compiler, concurrency, streaming & Suspense', mins: 26, diff: 'expert' },
            { id: 'l5-performance-architecture', title: 'Profiling, memory leaks & large apps', mins: 28, diff: 'expert' }
          ]
        }
      ]
    },
    {
      id: 6,
      file: 'level-6-production.html',
      label: 'Expert',
      title: 'Testing, Deployment & Production',
      tagline: 'Prove it works, keep it fast, and ship it without surprises.',
      time: '10–12 hours',
      outcome: 'Test at every level, debug production issues, meet accessibility/SEO basics and deploy with CI.',
      modules: [
        {
          title: 'Quality',
          lessons: [
            { id: 'l6-testing-unit', title: 'Vitest & React Testing Library', mins: 28, diff: 'expert' },
            { id: 'l6-testing-e2e', title: 'Integration tests & Playwright', mins: 26, diff: 'expert' },
            { id: 'l6-debug-monitor', title: 'DevTools, monitoring & production debugging', mins: 24, diff: 'expert' }
          ]
        },
        {
          title: 'Ship it',
          lessons: [
            { id: 'l6-a11y-seo-deploy', title: 'Accessibility, SEO, builds & CI/CD', mins: 30, diff: 'expert' }
          ]
        }
      ]
    }
  ],

  extras: [
    { file: 'projects.html', title: 'Projects Lab', icon: 'bi-kanban', desc: '15 builds from counter to production dashboard.' },
    { file: 'playground.html', title: 'Code Playground', icon: 'bi-terminal', desc: 'Run HTML, CSS and JavaScript in a safe sandbox.' },
    { file: 'interview.html', title: 'Interview Prep', icon: 'bi-chat-square-text', desc: 'Questions, output puzzles and take-home scenarios.' }
  ],

  projects: [
    { n: 1, title: 'Counter Application', level: 1, diff: 'beginner', skills: 'useState, events, derived UI' },
    { n: 2, title: 'Todo Application', level: 1, diff: 'beginner', skills: 'lists, keys, forms, immutability' },
    { n: 3, title: 'Digital Clock', level: 1, diff: 'beginner', skills: 'effects, intervals, cleanup' },
    { n: 4, title: 'Simple Calculator', level: 1, diff: 'beginner', skills: 'state machines, handlers' },
    { n: 5, title: 'Weather Application', level: 2, diff: 'intermediate', skills: 'fetch, loading/error, env API key' },
    { n: 6, title: 'CRUD User Management', level: 2, diff: 'intermediate', skills: 'forms, validation, optimistic list updates' },
    { n: 7, title: 'Search & Filter Dashboard', level: 2, diff: 'intermediate', skills: 'derived state, useDeferredValue' },
    { n: 8, title: 'Form Validation Suite', level: 2, diff: 'intermediate', skills: 'controlled forms, field-level errors' },
    { n: 9, title: 'Blog Application', level: 3, diff: 'advanced', skills: 'routing, context, markdown rendering' },
    { n: 10, title: 'E-commerce Frontend', level: 4, diff: 'advanced', skills: 'cart, routing, server state, checkout' },
    { n: 11, title: 'Admin Dashboard', level: 4, diff: 'advanced', skills: 'tables, filters, charts, role-based UI' },
    { n: 12, title: 'Authentication System', level: 4, diff: 'advanced', skills: 'guards, refresh tokens, session UX' },
    { n: 13, title: 'Full-stack News Portal', level: 5, diff: 'expert', skills: 'RSC, server actions, streaming' },
    { n: 14, title: 'Advanced E-commerce', level: 5, diff: 'expert', skills: 'optimistic cart, caching, performance' },
    { n: 15, title: 'Production React Dashboard', level: 6, diff: 'expert', skills: 'tests, CI, monitoring, a11y' }
  ],

  /* search aliases: API names and concepts that do not appear in lesson titles */
  keywords: {
    'l1-what-is-react': 'virtual dom reconciliation library framework spa client render element tree',
    'l1-js-setup': 'node npm vite create-vite project structure env esm imports bundler',
    'l1-jsx-components': 'jsx props children composition fragment classname htmlfor conditional rendering',
    'l1-rendering-events': 'lists keys event handlers onclick synthetic events forms rendering',
    'l1-styling-project': 'css modules tailwind styled-components classname first project layout',

    'l2-state': 'usestate immutability batching functional update derived state lifting state',
    'l2-forms': 'controlled uncontrolled input select textarea validation onchange submit reset',
    'l2-effects': 'useeffect cleanup dependency array strictmode subscriptions timers lifecycle',
    'l2-api': 'fetch abortcontroller loading error async await race condition env variables',
    'l2-refs-hooks': 'useref usememo usecallback custom hooks dom ref focus idempotent effects',

    'l3-reducer-context': 'usereducer usecontext provider dispatch actions global state splitting',
    'l3-memoization': 'memo usememo usecallback re-render referential equality profiling render counts',
    'l3-advanced-hooks': 'usedeferredvalue usetransition starttransition usesyncexternalstore ispending',
    'l3-refs-boundaries': 'error boundary lazy suspense portal useimperativehandle refs callbacks',
    'l3-patterns-suspense': 'compound components render props higher-order hoc code splitting composition',

    'l4-routing-auth': 'react router routes guards protected routes nested layout redirect auth',
    'l4-state-management': 'redux toolkit zustand jotai selectors client state store devtools',
    'l4-server-state': 'tanstack query swr cache invalidation stale time optimistic infinite scroll',
    'l4-forms-ts': 'typescript generics zod react-hook-form discriminated unions typed props',
    'l4-architecture-security': 'feature folders xss sanitize csrf tokens authorization boundaries conventions',

    'l5-actions': 'actions useactionstate useoptimistic useformstatus pending form action server action',
    'l5-rsc': 'server components client components use-client use-server next app router streaming rsc',
    'l5-compiler-concurrency': 'react compiler automatic memoization concurrent rendering scheduler lanes',
    'l5-performance-architecture': 'performance budgets lcp inp bundle splitting virtualisation architecture',

    'l6-testing-unit': 'vitest react testing library user-event jest mocks unit tests behaviour',
    'l6-testing-e2e': 'playwright cypress end-to-end integration msw visual regression flaky tests',
    'l6-debug-monitor': 'devtools profiler error reporting sentry source maps logs stack traces',
    'l6-a11y-seo-deploy': 'accessibility aria axe seo metadata lighthouse deploy ci github actions'
  }
};
