import { Routes, Route } from 'react-router-dom'

function Home() {
  return (
    <main>
      <h1>Welcome to SkillConnect</h1>
      <p>Connecting customers with skilled service providers.</p>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  )
}

export default App