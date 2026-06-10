import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

function Home() {
  return (
    <div className="container py-5">
      <h1 className="mb-4">OctoFit Tracker</h1>
      <p className="lead">A modern fitness tracker built with React 19, Vite, and Bootstrap.</p>
      <div className="mt-4">
        <Link className="btn btn-primary me-2" to="/dashboard">Dashboard</Link>
        <Link className="btn btn-outline-secondary" to="/about">About</Link>
      </div>
    </div>
  )
}

function Dashboard() {
  return (
    <div className="container py-5">
      <h2>Dashboard</h2>
      <p>Track workouts, activity, and performance.</p>
    </div>
  )
}

function About() {
  return (
    <div className="container py-5">
      <h2>About OctoFit Tracker</h2>
      <p>Multi-tier tracker with a React frontend and Node/Express backend.</p>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  )
}
