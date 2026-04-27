import { BrowserRouter, Routes, Route } from 'react-router'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/create-post"
          element={<h1>Create Post Page</h1>}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
