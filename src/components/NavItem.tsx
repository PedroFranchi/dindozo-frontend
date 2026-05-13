import { NavLink } from 'react-router-dom';

const NavItem = ({ to, icon, label }: { to: string, icon: string, label: string }) => (
  <NavLink to={to} className={({ isActive }) =>
    isActive 
      ? "bg-[#1e1e1e] text-[#f5f5f5] flex items-center gap-2.5 p-2.5 rounded-lg text-sm"
      : "flex items-center gap-2.5 p-2.5 rounded-lg text-sm text-[#a3a3a3]"
  }>
    {({ isActive }) => (
      <>
        <span className={isActive ? "text-[#22c55e]" : ""}>
          <i className={`ti ${icon}`}></i>
        </span>
        {label}
      </>
    )}
  </NavLink>
)

export default NavItem