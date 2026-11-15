import React, { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router";
import { FaUser } from "react-icons/fa6";
import { HiOutlineSun, HiOutlineMoon } from "react-icons/hi2";
import Button from "../common/Button";
import BurgerButton from "../common/BurgerButton";
import { useNavigation } from "../../context/NavigationContext";
import { useTheme } from "../../context/ThemeContext";
import "./Header.scss";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const { navLinks } = useNavigation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (mobileMenuOpen) return;

      if (currentScrollY <= 80) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current + 10) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY.current - 10) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`site-header ${!isVisible ? "site-header--hidden" : ""}`}
    >
      <div className="site-header__container">
        <div className="site-header__right">
          <NavLink to="/" className="site-header__logo">
            آژانس وب
          </NavLink>

          <nav className="site-header__nav">
            {navLinks.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) =>
                  `site-header__link ${isActive ? "site-header__link--active" : ""}`
                }
              >
                {item.title}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="site-header__left">
          <Button variant="primary" size="md" className="site-header__cta-btn">
            شروع همکاری
          </Button>

          <button
            type="button"
            className="site-header__theme-btn"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "تغییر به تم روشن" : "تغییر به تم تاریک"}
            title={theme === "dark" ? "حالت روشن" : "حالت تاریک"}
          >
            {theme === "dark" ? (
              <HiOutlineSun className="site-header__theme-icon" />
            ) : (
              <HiOutlineMoon className="site-header__theme-icon" />
            )}
          </button>

          <Button
            variant="icon"
            aria-label="پروفایل کاربری"
            className="site-header__user-btn"
          >
            <FaUser className="site-header__user-btn__icon" />
          </Button>

          <BurgerButton
            id="site-burger-menu"
            className="site-header__mobile-burger"
            checked={mobileMenuOpen}
            onChange={(e) => setMobileMenuOpen(e.target.checked)}
          />
        </div>
      </div>

      <div
        className={`site-header__mobile-drawer ${
          mobileMenuOpen ? "site-header__mobile-drawer--open" : ""
        }`}
      >
        <div className="site-header__mobile-drawer-inner">
          <nav className="site-header__mobile-nav">
            {navLinks.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `site-header__mobile-link ${
                    isActive ? "site-header__mobile-link--active" : ""
                  }`
                }
              >
                {item.title}
              </NavLink>
            ))}
            <div className="site-header__mobile-cta">
              <Button
                variant="primary"
                size="md"
                onClick={() => setMobileMenuOpen(false)}
                style={{ width: "100%" }}
              >
                شروع همکاری
              </Button>

              <button
                type="button"
                className="site-header__mobile-theme-btn"
                onClick={toggleTheme}
              >
                {theme === "dark" ? (
                  <>
                    <HiOutlineSun className="site-header__mobile-theme-icon" />
                    <span>تغییر به تم روشن</span>
                  </>
                ) : (
                  <>
                    <HiOutlineMoon className="site-header__mobile-theme-icon" />
                    <span>تغییر به تم تاریک</span>
                  </>
                )}
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
