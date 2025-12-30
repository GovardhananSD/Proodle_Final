import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              {/* Logo matches the Navbar style but slightly larger for the footer */}
              <img 
                src="/logo.png" 
                alt="Proodle Logo" 
                className="h-10 w-auto object-contain brightness-0 invert" 
              />
              
            </div>
            <p className="text-primary-foreground/80 text-sm mb-6 leading-relaxed">
              Delivering innovative IT solutions and digital transformation services to empower your business.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-all duration-300 hover:-translate-y-1"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-all duration-300 hover:-translate-y-1"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-all duration-300 hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://www.instagram.com/proodleinnovation?igsh=MWwzMmcxZXRtZ3Ficw=="
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-all duration-300 hover:-translate-y-1"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-primary-foreground/80 text-sm">Computer Training & Programming</li>
              <li className="text-primary-foreground/80 text-sm">Data Processing & Publishing</li>
              <li className="text-primary-foreground/80 text-sm">Software Development</li>
              <li className="text-primary-foreground/80 text-sm">System Design & Architecture</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-primary-foreground/80">
                <MapPin size={20} className="mt-0.5 text-accent flex-shrink-0" />
                <span className="leading-relaxed"> No.6, Sundaram Street, Saibaba Colony, Coimbatore – 641038</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-primary-foreground/80">
                <Phone size={20} className="text-accent flex-shrink-0" />
                <span>+91 9150400114</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-primary-foreground/80">
                <Mail size={20} className="text-accent flex-shrink-0" />
                <span className="break-all">proodleinnovation@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 pt-8 mt-8 text-center">
          <p className="text-sm text-primary-foreground/60">
            &copy; {currentYear} Proodle. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;