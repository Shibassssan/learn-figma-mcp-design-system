import { HTMLAttributes, ReactNode } from "react";

export type FooterLink = {
  label: string;
  href: string;
};

export type FooterSection = {
  title: string;
  links: FooterLink[];
};

export type SocialLink = {
  name: string;
  href: string;
  icon: ReactNode;
};

export type FooterProps = HTMLAttributes<HTMLElement> & {
  /** Logo content */
  logo?: ReactNode;
  /** Description text */
  description?: string;
  /** Link sections */
  sections?: FooterSection[];
  /** Social links */
  socialLinks?: SocialLink[];
  /** Bottom text (copyright) */
  bottomText?: string;
  /** Newsletter form */
  newsletter?: boolean;
};

const Footer = ({
  logo,
  description,
  sections = [],
  socialLinks = [],
  bottomText,
  newsletter = false,
  className = "",
  ...props
}: FooterProps) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={`bg-secondary-900 text-secondary-200 ${className}`}
      {...props}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-4">
            {logo || (
              <span className="text-2xl font-bold text-white">Logo</span>
            )}
            {description && (
              <p className="mt-4 text-sm leading-relaxed text-secondary-400">
                {description}
              </p>
            )}

            {/* Social Links */}
            {socialLinks.length > 0 && (
              <div className="mt-6 flex gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-secondary-400 hover:text-white transition-colors"
                    aria-label={link.name}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Link Sections */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {sections.map((section) => (
              <div key={section.title}>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                  {section.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-sm text-secondary-400 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Section */}
          {newsletter && (
            <div className="lg:col-span-3">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                Subscribe to our newsletter
              </h3>
              <p className="mt-4 text-sm text-secondary-400">
                Get the latest updates and news right in your inbox.
              </p>
              <form className="mt-4">
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 text-sm bg-secondary-800 border border-secondary-700 rounded-lg text-white placeholder-secondary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Subscribe
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-secondary-800">
          <p className="text-sm text-secondary-500 text-center">
            {bottomText || `© ${currentYear} Company. All rights reserved.`}
          </p>
        </div>
      </div>
    </footer>
  );
};

Footer.displayName = "Footer";

export { Footer };
