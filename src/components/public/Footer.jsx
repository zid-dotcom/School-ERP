import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap, MapPin, Phone, Mail, Clock, Globe, Share2, MessageCircle, ArrowUpRight } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-600 to-emerald-400 text-slate-950 flex items-center justify-center font-bold">
                <GraduationCap className="w-6 h-6 text-slate-950" />
              </div>
              <div>
                <span className="text-xl font-bold text-white tracking-tight">Green Valley</span>
                <span className="block text-xs font-semibold text-emerald-400 uppercase tracking-widest">Public School</span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Empowering young minds with world-class CBSE education, character building, technological innovation, and holistic development since 2001.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-3">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-emerald-400 transition-colors">About Us</Link></li>
              <li><Link to="/academics" className="hover:text-emerald-400 transition-colors">Academics & Curriculum</Link></li>
              <li><Link to="/admissions" className="hover:text-emerald-400 transition-colors">Admissions 2026–27</Link></li>
              <li><Link to="/facilities" className="hover:text-emerald-400 transition-colors">Infrastructure & Facilities</Link></li>
              <li><Link to="/activities" className="hover:text-emerald-400 transition-colors">Sports & Co-Curricular</Link></li>
              <li><Link to="/news" className="hover:text-emerald-400 transition-colors">News & Events</Link></li>
            </ul>
          </div>

          {/* ERP & Portals */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-3">
              Portals & ERP
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/erp/login" className="text-emerald-400 hover:underline flex items-center gap-1 font-medium">
                  <span>School ERP Login</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li><Link to="/gallery" className="hover:text-emerald-400 transition-colors">Photo & Video Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-emerald-400 transition-colors">Contact Us</Link></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">CBSE Mandatory Disclosure</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Career Opportunities</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-3">
              Contact School
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <span>124 Knowledge Corridor, Sector 62, New Delhi - 110001, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+91 (011) 2894-5000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>info@gvps.edu.in</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Mon – Sat: 08:00 AM – 03:30 PM</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Green Valley Public School. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-400">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400">Terms of Use</a>
            <a href="#" className="hover:text-slate-400">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
