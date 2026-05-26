import { Outlet, NavLink } from "react-router-dom";
import './App.css'

function App() {
  return (
    <div>
      <nav>
        <NavLink to='/'>Home</NavLink>
        <NavLink to='/posts'>All Posts</NavLink>
        <NavLink to='/posts/userid'>Your Posts</NavLink>
      </nav>
      <Outlet />
    </div>
  )
}

export default App