import { Link, NavLink } from 'react-router-dom'

const linkStyle = ({ isActive }) => ({
  marginRight: 12,
  textDecoration: 'none',
  fontWeight: isActive ? 700 : 500,
})

export default function Navbar() {
  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      marginBottom: 16
    }}>
      <Link to="/" style={{ textDecoration: 'none', fontWeight: 800, fontSize: 20 }}>
        ✅ Task Manager
      </Link>

      <nav>
        <NavLink to="/" style={linkStyle}>Tasks</NavLink>
        <NavLink to="/add" style={linkStyle}>Add Task</NavLink>
      </nav>
    </header>
  )
}
