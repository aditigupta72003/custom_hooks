import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Posts from "./pages/Posts";
import Users from "./pages/Users";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ThemeToggle from "./pages/ThemeToggle";
import WindowInfo from "./pages/WindowInfo";

export default function App() {
  return (
    <Router>
      <nav style={{ display: "flex", gap: "1rem" }}>
        <Link to="/posts">📄 Posts</Link>
        <Link to="/users">👤 Users</Link>
        <Link to="/login">🔑 Login</Link>
        <Link to="/signup">📝 Signup</Link>
        <Link to="/theme">🎨 Theme</Link>
        <Link to="/window">📏 Window</Link>
      </nav>

      <Routes>
        <Route path="/posts" element={<Posts />} />
        <Route path="/users" element={<Users />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/theme" element={<ThemeToggle />} />
        <Route path="/window" element={<WindowInfo />} />
      </Routes>
    </Router>
  );
}
