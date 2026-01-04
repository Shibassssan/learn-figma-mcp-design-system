"use client";

import { HTMLAttributes, ReactNode, useState } from "react";
import { Button } from "../Button";

export type NavItem = {
  label: string;
  href: string;
  isActive?: boolean;
};

export type HeaderProps = HTMLAttributes<HTMLElement> & {
  /** Logo content */
  logo?: ReactNode;
  /** Navigation items */
  navItems?: NavItem[];
  /** Right side actions */
  actions?: ReactNode;
  /** Whether header is sticky */
  sticky?: boolean;
  /** Whether header has border */
  bordered?: boolean;
};

const Header = ({
  logo,
  navItems = [],
  actions,
  sticky = true,
  bordered = true,
  className = "",
  ...props
}: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const baseStyles = [
    "w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
    sticky ? "sticky top-0 z-50" : "",
    bordered ? "border-b border-border" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={baseStyles} {...props}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            {logo || (
              <span className="text-xl font-bold text-primary-600">Logo</span>
            )}
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={[
                  "px-4 py-2 text-sm font-medium rounded-lg transition-colors",
                  item.isActive
                    ? "text-primary-600 bg-primary-50"
                    : "text-secondary-600 hover:text-foreground hover:bg-muted",
                ].join(" ")}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            {actions || (
              <>
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
                <Button size="sm">Get Started</Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-secondary-600 hover:bg-muted"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={[
                    "px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                    item.isActive
                      ? "text-primary-600 bg-primary-50"
                      : "text-secondary-600 hover:text-foreground hover:bg-muted",
                  ].join(" ")}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-border flex flex-col gap-2">
              {actions || (
                <>
                  <Button variant="ghost" fullWidth>
                    Sign In
                  </Button>
                  <Button fullWidth>Get Started</Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

Header.displayName = "Header";

export { Header };
