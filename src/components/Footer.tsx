"use client";

import Link from "next/link";
import {
  HiMail,
  HiPhone,
  HiLocationMarker,
} from "react-icons/hi";
import {
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaGithub,
} from "react-icons/fa";

const quickLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#escrow" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Contact", href: "#cta" },
];

const serviceLinks = [
  { name: "Web Development", href: "#services" },
  { name: "Content Automation", href: "#services" },
  { name: "SEO & Marketing", href: "#services" },
  { name: "Design & Branding", href: "#services" },
];

const socialLinks = [
  { Icon: FaTwitter, href: "#", label: "Twitter" },
  { Icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
  { Icon: FaInstagram, href: "#", label: "Instagram" },
  { Icon: FaGithub, href: "#", label: "GitHub" },
];

export default function Footer() {
  return (
    <footer className="bg-phantom-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="#hero" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-electric-blue to-neon-green flex items-center justify-center">
                <span className="text-phantom-black font-bold text-sm">
                  FH
                </span>
              </div>
              <span className="text-white font-bold text-lg">
                Freelance<span className="text-electric-blue">Hub</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your on-demand freelancer agency. We unite top freelancers under
              one roof — flexible, fast, escrow-protected.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-neon-green hover:bg-white/10 transition-all duration-200"
                >
                  <Icon size={16} />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-neon-green transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-neon-green transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <HiMail className="text-electric-blue shrink-0" size={16} />
                hello@freelancehub.com
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <HiPhone className="text-electric-blue shrink-0" size={16} />
                +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <HiLocationMarker
                  className="text-electric-blue shrink-0"
                  size={16}
                />
                San Francisco, CA
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} FreelanceHub. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="text-gray-500 text-sm hover:text-gray-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-gray-500 text-sm hover:text-gray-300 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
