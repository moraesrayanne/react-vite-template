import { Routes, Route } from 'react-router-dom'

const stack = [
  'React 18 + Vite',
  'TypeScript strict',
  'React Router v6',
  'TanStack React Query v5',
  'Axios + interceptors',
  'React Hook Form + Zod',
  'Vitest + Testing Library',
  'ESLint + Prettier',
  'Husky + Commitlint',
]

function HomePage() {
  return (
    <div className="page">
      <div className="card">
        <div className="badge">Template</div>
        <h1>React Starter</h1>
        <p className="subtitle">Delete this page and start building your app.</p>

        <ul className="stack">
          {stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="hint">
          Entry point: <code>src/main.tsx</code> · Routes: <code>src/App.tsx</code>
        </div>
      </div>
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="page">
      <div className="card">
        <div className="badge">404</div>
        <h1>Page not found</h1>
        <p className="subtitle">The page you're looking for doesn't exist.</p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
