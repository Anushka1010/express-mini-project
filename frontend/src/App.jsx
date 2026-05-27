import { Outlet, NavLink } from "react-router-dom";
import './App.css'
import './navbar.css';

function App() {
  return (
    <div className="layout-container">
      <nav className="navbar">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>
        <NavLink to="/posts" className="nav-link">
          All Posts
        </NavLink>
        <NavLink to="/yourposts" className="nav-link">
          Your Posts
        </NavLink>
      </nav>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default App