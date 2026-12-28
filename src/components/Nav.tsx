import { useEffect, useState, type ReactNode } from "react";
import { cx } from "class-variance-authority";
import logo from "../assets/logo-128.png";
import { Bars3BottomRightIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { Container } from "./ui/Container";
import { Picture } from "./ui/Picture";

type NavItemProps = {
  href: string;
  children: ReactNode;
  onClick?: () => void;
};

const NavItem = ({ href, children, onClick }: NavItemProps) => {
  return (
    <li className="m-0 text-center">
      <a
        className="hover:bg-yellow focus-visible:bg-yellow block w-full px-4 py-3 font-semibold text-gray-50 transition hover:text-gray-950 focus-visible:text-gray-950 focus-visible:outline-none md:rounded-full md:py-2 md:text-gray-950 md:hover:bg-gray-50/25"
        href={href}
        onClick={onClick}
      >
        {children}
      </a>
    </li>
  );
};

export const Nav = () => {
  const [isNavExpanded, setIsNavExpanded] = useState(false);

  useEffect(() => {
    if (!isNavExpanded) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsNavExpanded(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isNavExpanded]);

  const closeMenu = () => setIsNavExpanded(false);

  return (
    <nav
      aria-label="Main"
      className="absolute z-10 w-full px-5 py-4 md:p-14 md:py-8"
    >
      <Container className="flex justify-between">
        <a
          className="hover:animate-flip block w-12 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:w-16"
          href="/"
        >
          <Picture
            src={logo}
            width={128}
            height={128}
            alt="Braden Frazer home"
            loading="eager"
            decoding="sync"
          />
        </a>
        <div className="flex items-center">
          <button
            type="button"
            className="-mr-4 block rounded-full bg-gray-950 p-4 text-gray-50 hover:bg-gray-700 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950 focus-visible:outline-none md:hidden"
            aria-expanded={isNavExpanded}
            aria-controls="primary-navigation"
            aria-label={
              isNavExpanded ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setIsNavExpanded((expanded) => !expanded)}
          >
            {isNavExpanded ? (
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Bars3BottomRightIcon className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
          <ul
            id="primary-navigation"
            className={cx(
              "absolute left-0 ml-5 w-[calc(100%-40px)] flex-col divide-y divide-gray-900 overflow-hidden rounded-lg bg-gray-950 text-gray-50 transition-all md:visible md:not-sr-only md:relative md:top-0 md:flex md:flex-row md:gap-6 md:divide-y-0 md:rounded-full md:bg-gray-400 md:text-gray-950 md:opacity-100 lg:gap-12",
              isNavExpanded
                ? "visible top-24 flex opacity-100"
                : "invisible sr-only top-32 opacity-0",
            )}
          >
            <NavItem href="#work" onClick={closeMenu}>
              Work
            </NavItem>
            <NavItem href="#about" onClick={closeMenu}>
              About
            </NavItem>
            <NavItem href="#contact" onClick={closeMenu}>
              Contact
            </NavItem>
          </ul>
        </div>
      </Container>
    </nav>
  );
};
