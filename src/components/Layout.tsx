import { Link, useLocation } from "react-router-dom";
import { Video, Image, Home, Cpu, User, MoreHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import "../styles/layout.css";
import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const navItems = [
    { icon: Video, label: "Cameras", path: "/cameras" },
    { icon: Image, label: "Videos", path: "/videos" },
    { icon: Home, label: "Home", path: "/dashboard" },
    { icon: Cpu, label: "AI", path: "/ai" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="layout">
      <header className="nav-container" ref={menuRef}>
        {/* MORE BUTTON */}
        {!isOpen && <div className="nav-menu-container nav-top">
          <button
            className="more-btn"
            onClick={() => setIsOpen((v) => !v)}
          >
            <MoreHorizontal className="nav-icon" size={48} />
          </button>
        </div>}

        {/* DROPDOWN */}
        {isOpen &&
        <div className="nav-opened">
          <div className="nav-menu-container dropdown">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} to={item.path} className="nav-item">
                  <span className="nav-label">{item.label}</span>
                  <Icon className="nav-icon" size={48} />
                </Link>
              );
            })}
          </div>
          <div className="more-btn-wrapper">
            <div className="nav-menu-container nav-top">
              <button
                className="more-btn"
                onClick={() => setIsOpen((v) => !v)}
              >
                <MoreHorizontal className="nav-icon" size={48} />
              </button>
            </div>
          </div>
        </div>}
      </header>

      <main className="pages">{children}</main>
    </div>
  );
}
