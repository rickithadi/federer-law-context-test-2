import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface HeaderProps {
  siteName: string;
  logo: any[];
  navigation: {
    html: string;
    links: Array<{
      text: string;
      href: string;
    }>;
  }[];
  contactInfo: {
    phone: string;
    email: string;
  };
}

const Header: React.FC<HeaderProps> = ({
  siteName,
  logo,
  navigation,
  contactInfo,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-brand-1 shadow-lg">
      <div className="navbar container mx-auto">
        <div className="navbar-start">
          <Link to="/" className="btn btn-ghost normal-case text-xl text-brand-3">
            {siteName}
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          {navigation[0].links.map((link, index) => (
            <NavLink
              key={index}
              to={link.href}
              className={({ isActive }) =>
                `btn btn-ghost ${isActive ? 'text-brand-3' : 'text-brand-2'}`
              }
            >
              {link.text}
            </NavLink>
          ))}
        </div>
        <div className="navbar-end">
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-brand-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </label>
            <ul
              tabIndex={0}
              className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52 bg-brand-1"
            >
              {navigation[0].links.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-brand-2 hover:text-brand-3">
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <a
            href={`tel:${contactInfo.phone}`}
            className="btn btn-ghost text-brand-3 hidden lg:flex"
          >
            {contactInfo.phone}
          </a>
          <a
            href={`mailto:${contactInfo.email}`}
            className="btn btn-primary text-brand-1 hidden lg:flex"
          >
            Contact Us
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;