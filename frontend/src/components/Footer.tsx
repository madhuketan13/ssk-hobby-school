import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import SchoolSeal from './SchoolSeal';

const courses = ['Veena', 'Guitar', 'Keyboard', 'Bharatanatyam', 'Kuchipudi', 'Western Dance'];

export const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-brand-900 text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid-white bg-[size:36px_36px] opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <SchoolSeal size={36} />
              <span className="font-display text-lg font-bold">Sri Sai Krupa School</span>
            </div>
            <p className="mb-2 text-sm text-white/70">Music, Dance &amp; Hobby School</p>
            <p className="max-w-xs text-sm leading-relaxed text-white/60">
              Nurturing passion and talent in traditional and modern arts. All ages
              welcome — because age should never stop passion.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg font-semibold">Our Courses</h3>
            <ul className="space-y-2 text-sm text-white/70">
              {courses.map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-gold-400" /> {c}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg font-semibold">Contact Us</h3>
            <div className="space-y-3 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold-400" /> Hyderabad, India
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold-400" /> +91 9396254383
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold-400" /> sskhobbyschool@gmail.com
              </div>
            </div>
          </div>
        </div>

        <div className="my-8 h-px w-full bg-white/10" />

        <div className="flex flex-col items-center justify-between gap-3 text-center text-sm text-white/50 md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} Sri Sai Krupa School. All rights reserved.</p>
          <Link to="/register" className="text-gold-400 hover:text-gold-300">
            Begin your journey today →
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
