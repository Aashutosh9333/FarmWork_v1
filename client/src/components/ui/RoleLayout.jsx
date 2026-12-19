import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';
import farmworkLogo from '../../assets/images/farmwork-logo.svg';

const QUICK_ACCESS = [
  { to: '/farmmarket', icon: '🛒', label: 'FarmMarket' },
  { to: '/farmtech', icon: '🌱', label: 'FarmTech' },
  { to: '/chatx', icon: '💬', label: 'ChatX' },
];

export default function RoleLayout({ navItems, showQuickAccess = true }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
      isActive ? 'bg-[#0E5B24] text-white' : 'text-[#1C2921] hover:bg-green-50'
    }`;

  const bottomClass = ({ isActive }) =>
    `flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-semibold ${
      isActive ? 'text-[#0E5B24]' : 'text-[#728078]'
    }`;

  return (
    <div className="min-h-dvh bg-[#F2F6F3] lg:flex">
      {/* Sidebar — desktop */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:shrink-0 bg-white border-r border-[#E1EAE3] p-4 sticky top-0 h-dvh">
        <img src={farmworkLogo} alt="FarmWork" className="h-14 w-auto self-start" />
        <nav className="mt-6 space-y-1">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              <span className="text-lg">{item.icon}</span>{item.label}
            </NavLink>
          ))}
        </nav>
        {showQuickAccess && (
          <>
            <p className="mt-6 mb-2 px-3.5 text-xs font-bold uppercase tracking-wide text-[#728078]">Quick Access</p>
            <nav className="space-y-1">
              {QUICK_ACCESS.map((item) => (
                <NavLink key={item.to} to={item.to} className={linkClass}>
                  <span className="text-lg">{item.icon}</span>{item.label}
                </NavLink>
              ))}
            </nav>
          </>
        )}
        <div className="mt-auto border-t border-[#E1EAE3] pt-4">
          <p className="px-3.5 text-sm font-bold text-[#1C2921]">{user?.full_name}</p>
          <p className="px-3.5 text-xs text-[#728078]">{user?.village}, {user?.district}</p>
          <button onClick={handleLogout}
            className="mt-3 w-full rounded-xl border border-[#E1EAE3] py-2.5 text-sm font-semibold hover:bg-red-50 hover:text-red-700">
            Logout
          </button>
        </div>
      </aside>

      {/* Main column */}
      <div className="flex-1 min-w-0">
        {/* Topbar — mobile/tablet */}
        <header className="lg:hidden sticky top-0 z-10 bg-white border-b border-[#E1EAE3] px-4 py-2.5 flex items-center justify-between">
          <img src={farmworkLogo} alt="FarmWork" className="h-10 w-auto" />
          <button onClick={handleLogout}
            className="rounded-lg border border-[#E1EAE3] px-3 py-1.5 text-sm font-semibold">
            Logout
          </button>
        </header>

        <div className="pb-20 lg:pb-0">
          <Outlet />
        </div>
      </div>

      {/* Bottom nav — mobile */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-10 bg-white border-t border-[#E1EAE3] flex">
        {navItems.slice(0, 5).map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end} className={bottomClass}>
            <span className="text-xl leading-none">{item.icon}</span>
            {item.short || item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}