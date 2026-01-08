import { NavLink } from 'react-router-dom';

/**
 * Navigation component props
 */
interface NavigationProps {
  mobile?: boolean;
}

/**
 * Modern Navigation component with gradient active states
 *
 * Displays navigation links for all main routes
 * Responsive: horizontal on desktop, vertical on mobile
 */
export function Navigation({ mobile = false }: NavigationProps) {
  const links = [
    { to: '/', label: 'Home' },
    { to: '/books', label: 'Books' },
    { to: '/recommendations', label: 'Recommendations' },
    { to: '/reading-lists', label: 'Reading Lists' },
    { to: '/admin', label: 'Admin' },
  ];

  const baseClasses = 'transition-all duration-300 font-semibold';
  const activeClasses = mobile
    ? 'text-red-600 bg-red-50 border-l-4 border-red-600'
    : 'text-red-600 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gradient-to-r after:from-red-600 after:to-orange-600';
  const inactiveClasses = 'text-slate-700 hover:text-red-600';

  const containerClasses = mobile ? 'flex flex-col space-y-2' : 'flex space-x-8';

  const linkClasses = mobile ? 'py-2.5 px-4 rounded-lg hover:bg-red-50' : 'pb-1';

  return (
    <nav className={containerClasses}>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `${baseClasses} ${linkClasses} ${isActive ? activeClasses : inactiveClasses}`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
