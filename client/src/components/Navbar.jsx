import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  return (
    <header className="navbar">
      <Link to="/" className="brand">Medicine Reminder</Link>
      <nav>
        {user ? (
          <>
            <NavLink to="/" end>Today</NavLink>
            <NavLink to="/medicines" end>All Medicines</NavLink>
            <NavLink to="/medicines/new">Add Medicine</NavLink>
            <span className="user-name">{user.name}</span>
            <button type="button" className="button secondary" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
