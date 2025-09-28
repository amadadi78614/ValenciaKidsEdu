import { Link } from "wouter";
import { GraduationCap, Facebook, Twitter, Instagram, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* School Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <GraduationCap className="text-primary-foreground" />
              </div>
              <div>
                <h4 className="text-xl font-bold">Valencia Primary School</h4>
                <p className="text-background/70">Learning Hub</p>
              </div>
            </div>
            <p className="text-background/80 mb-4 max-w-md">
              Providing quality education and interactive learning experiences for Grade R through Grade 3 students, 
              aligned with the CAPS curriculum.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-background/60 hover:text-background transition-colors"
                data-testid="social-facebook"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="#" 
                className="text-background/60 hover:text-background transition-colors"
                data-testid="social-twitter"
              >
                <Twitter size={20} />
              </a>
              <a 
                href="#" 
                className="text-background/60 hover:text-background transition-colors"
                data-testid="social-instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-semibold mb-4">Quick Links</h5>
            <ul className="space-y-2 text-background/80">
              <li>
                <Link href="/#grades">
                  <span className="hover:text-background transition-colors cursor-pointer" data-testid="footer-grades">
                    Grade Levels
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/resources">
                  <span className="hover:text-background transition-colors cursor-pointer" data-testid="footer-resources">
                    Resources
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/parent-portal">
                  <span className="hover:text-background transition-colors cursor-pointer" data-testid="footer-parent-portal">
                    Parent Portal
                  </span>
                </Link>
              </li>
              <li>
                <button type="button" className="hover:text-background transition-colors text-left" data-testid="footer-contact">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h5 className="font-semibold mb-4">Contact Info</h5>
            <div className="space-y-2 text-background/80 text-sm">
              <p className="flex items-center">
                <Phone className="mr-2 h-4 w-4" />
                (011) 123-4567
              </p>
              <p className="flex items-center">
                <Mail className="mr-2 h-4 w-4" />
                info@valencia-primary.edu
              </p>
              <p className="flex items-center">
                <MapPin className="mr-2 h-4 w-4" />
                123 Education Street<br />Valencia, SA
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center">
          <p className="text-background/60 text-sm">
            © 2024 Valencia Primary School. All rights reserved. | 
            <a href="#" className="hover:text-background transition-colors ml-1 mr-1">Privacy Policy</a> | 
            <a href="#" className="hover:text-background transition-colors ml-1">Terms of Use</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
