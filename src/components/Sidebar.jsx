import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">AdminPro</h2>
      <NavLink to="/" end>Dashboard</NavLink>
      <NavLink to="/users">Users</NavLink>
      <NavLink to="/settings">Settings</NavLink>
    </aside>
  );
}

export default Sidebar;
