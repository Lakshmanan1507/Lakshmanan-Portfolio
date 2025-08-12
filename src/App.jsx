import './App.css'
import { NavLink, Route, Routes } from "react-router-dom"
import Home from './pages/Home'
import About from './pages/About'
import Education from './Pages/Education'
import Project from './Pages/Project'
import Skills from './Pages/Skills'

function App() {
  return (
    <>
      <nav className='navBar'>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/Education">Education</NavLink>
        <NavLink to="/Skills">Skills</NavLink>
        <NavLink to="/Project">Project</NavLink>
        <NavLink to="/About">About</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/Education" element={<Education/>} />
        <Route path="/Skills" element={<Skills/>} />
        <Route path="/Project" element={<Project/>} />
        <Route path="/About" element={<About/>} />
      </Routes>
    </>
  )
}

export default App
