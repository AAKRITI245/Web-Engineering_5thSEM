
import { Link, NavLink, Outlet } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { Button } from "./UI/Button";

function Layout() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  const linkClass = ({ isActive }) =>
    `font-medium transition hover:text-primary ${
      isActive ? "text-primary" : "text-muted"
    }`;

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="border-b border-line bg-surface">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4">
          <Link to="/" className="mr-auto text-xl font-bold text-fg">
            Frontend Lab
          </Link>

          <NavLink to="/" className={linkClass}>Home</NavLink>
<NavLink
  to="/users"
  onMouseEnter={() => import("../pages/Users.jsx")}
>
  Users
</NavLink>
          {user ? (
            <>
              <NavLink to="/profile" className={linkClass}>Profile</NavLink>
              <Button variant="ghost" onClick={logout}>Logout</Button>
            </>
          ) : (
            <NavLink to="/login" className={linkClass}>Login</NavLink>
          )}

          <Button variant="ghost" onClick={toggleTheme}>
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </Button>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
