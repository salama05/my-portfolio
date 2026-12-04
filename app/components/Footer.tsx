import { Link } from "react-router";
import { profile } from "../profile";
import { Logo } from "./Logo";
import {
  GitHubIcon,
  IconTile,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  WhatsAppIcon,
  XSocialIcon,
} from "./Icons";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-24 sm:pb-16 border-t border-slate-800/80" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand col */}
          <div className="md:col-span-2">
            <div className="mb-4">
              <Logo variant="dark" size="lg" />
            </div>
            <p className="text-slate-400 leading-relaxed mb-6 text-sm max-w-sm">
              {profile.tagline}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={profile.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Abdessalam on X (Twitter)"
                className="inline-flex rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <IconTile variant="dark">
                  <XSocialIcon size={20} />
                </IconTile>
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Abdessalam on LinkedIn"
                className="inline-flex rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <IconTile variant="dark">
                  <LinkedInIcon size={20} />
                </IconTile>
              </a>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View Abdessalam's GitHub profile"
                className="inline-flex rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <IconTile variant="dark">
                  <GitHubIcon size={20} />
                </IconTile>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold mb-6 text-xs uppercase tracking-widest text-slate-300">
              Quick Links
            </h4>
            <nav aria-label="Footer navigation">
              <div className="space-y-3">
                <Link to="/about" className="block text-slate-400 hover:text-white transition-colors text-sm">
                  About Me
                </Link>
                <Link to="/portfolio" className="block text-slate-400 hover:text-white transition-colors text-sm">
                  Portfolio
                </Link>
                <Link to="/services" className="block text-slate-400 hover:text-white transition-colors text-sm">
                  Services
                </Link>
                <Link to="/contact" className="block text-slate-400 hover:text-white transition-colors text-sm">
                  Contact Me
                </Link>
              </div>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-6 text-xs uppercase tracking-widest text-slate-300">
              Contact
            </h4>
            <div className="space-y-3 text-slate-400">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2.5 text-sm hover:text-white transition-colors"
                aria-label={`Send email to ${profile.email}`}
              >
                <MailIcon size={16} className="text-primary-muted" />
                <span>{profile.email}</span>
              </a>
              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm hover:text-white transition-colors"
                aria-label={`Message on WhatsApp: ${profile.whatsapp}`}
                title="Message on WhatsApp"
              >
                <WhatsAppIcon size={16} className="text-accent" />
                <span>WhatsApp: {profile.whatsapp}</span>
              </a>
              <div className="flex items-center gap-2.5 text-sm">
                <MapPinIcon size={16} className="text-slate-400" />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800/80 pt-8 text-center">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} {profile.name} — All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
