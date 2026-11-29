import { Mail, Phone, MapPin, Linkedin, Facebook } from "lucide-react";
import { LINKEDIN_URL } from "@/config/site";
import XIcon from "./icons/XIcon";
import logo from "@/assets/logo.png";

const Footer = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();

    if (path === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const element = document.querySelector(path);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-card/50 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <img src={logo} alt="NexServ Consulting" className="h-12 w-auto logo-adaptive" />
            <p className="text-sm text-muted-foreground text-left pl-12">
              Data and design, in sync.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Quick Links</h3>
            <ul className="space-y-1">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleNavClick(e, "#home")}
                  className="inline-block py-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleNavClick(e, "#about")}
                  className="inline-block py-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Company
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, "#services")}
                  className="inline-block py-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  onClick={(e) => handleNavClick(e, "#portfolio")}
                  className="inline-block py-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Work
                </a>
              </li>
              <li>
                <a
                  href="#blog"
                  onClick={(e) => handleNavClick(e, "#blog")}
                  className="inline-block py-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Services</h3>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">Data Migration</li>
              <li className="text-sm text-muted-foreground">Database Optimization</li>
              <li className="text-sm text-muted-foreground">Data Conversion</li>
              <li className="text-sm text-muted-foreground">Database Management</li>
              <li className="text-sm text-muted-foreground">Excel & MS Access Solutions</li>
              <li className="text-sm text-muted-foreground">Web Development</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail size={16} />
                <span>info@nexservconsulting.com</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={16} />
                <span>BC, Canada</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-4">
              {/* Add Facebook / X links here once real company profiles exist. */}
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground hover:text-primary transition-colors"
                aria-label="NexServ Consulting on LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} NexServ Consulting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
