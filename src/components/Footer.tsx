import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

export const Footer = () => (
  <footer className="px-6 pb-10 pt-6">
    <div className="container-soft rounded-[2rem] p-10 md:p-14 bg-charcoal text-white/80">
      <div className="grid md:grid-cols-3 gap-10">
        <div>
          <div className="bg-white inline-block rounded-2xl p-3 mb-4">
            <img src={logo} alt="E & E Space logo" className="h-10 w-auto" />
          </div>
          <p className="italic text-sm leading-relaxed text-white/70">
            "Every emotion deserves a safe space."
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4 text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/why" className="hover:text-primary transition-smooth">Why Conversation Space</Link></li>
            <li><Link to="/why/genesis" className="hover:text-primary transition-smooth">Our Story</Link></li>
            <li><Link to="/offerings" className="hover:text-primary transition-smooth">Our Offerings</Link></li>
            <li><Link to="/gallery" className="hover:text-primary transition-smooth">Gallery</Link></li>
            <li><Link to="/membership" className="hover:text-primary transition-smooth">Membership</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-smooth">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4 text-white">Our Offerings</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/offerings/school-kids" className="hover:text-primary transition-smooth">School Kids</Link></li>
            <li><Link to="/offerings/college-students" className="hover:text-primary transition-smooth">College Students</Link></li>
            <li><Link to="/offerings/family-group" className="hover:text-primary transition-smooth">Family Group</Link></li>
            <li><Link to="/offerings/professionals" className="hover:text-primary transition-smooth">Professionals</Link></li>
            <li><Link to="/offerings/customized-group" className="hover:text-primary transition-smooth">Customized Group</Link></li>
          </ul>
          <div className="mt-6">
            <h4 className="font-display font-semibold mb-2 text-white">Reach Out</h4>
            <ul className="space-y-2 text-sm">
              <li>hello@eandespace.com</li>
              <li>+91 90000 00000</li>
              <li><Link to="/contact" className="hover:text-primary transition-smooth">Contact form</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15 mt-10 pt-6 text-xs text-white/60 text-center">
        © {new Date().getFullYear()} <span className="text-primary">E &amp; E Space</span> — Explore Emotions. Made with care.
      </div>
    </div>
  </footer>
);
