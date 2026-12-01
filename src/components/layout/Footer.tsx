import { Github, Instagram, Linkedin, Mail } from "lucide-react";

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1.5 rounded-lg inline-block">
                <img
                  src={`${import.meta.env.BASE_URL}pct-ieee-logo.png`}
                  alt="PCT IEEE Logo"
                  className="h-10 w-auto"
                />
              </div>
              <span className="font-display font-bold text-2xl text-white">
                PCT IEEE
              </span>
            </div>
            <p className="text-slate-400 max-w-sm leading-relaxed">
              Advancing Technology for Humanity at Pennsylvania College of Technology.
              Empowering students through technical workshops, networking, and innovation.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="bg-slate-900 p-2.5 rounded-full hover:bg-primary hover:text-white transition-all duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="bg-slate-900 p-2.5 rounded-full hover:bg-primary hover:text-white transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-slate-900 p-2.5 rounded-full hover:bg-primary hover:text-white transition-all duration-300">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://discord.gg/q3Z8Wc7q" target="_blank" rel="noopener noreferrer" className="bg-slate-900 p-2.5 rounded-full hover:bg-[#5865F2] hover:text-white transition-all duration-300" aria-label="Join our Discord">
                <DiscordIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-white text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#events" className="hover:text-white transition-colors">Upcoming Events</a></li>
              <li><a href="#officers" className="hover:text-white transition-colors">Our Team</a></li>
              <li><a href="#join" className="hover:text-white transition-colors">Become a Member</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-white text-lg mb-6">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a href="mailto:pct.ieee@pct.edu" className="flex items-center gap-3 hover:text-white transition-colors group">
                  <Mail className="w-5 h-5 text-slate-500 group-hover:text-primary transition-colors" />
                  pct.ieee@pct.edu
                </a>
              </li>
              <li className="text-slate-400">
                Pennsylvania College of Technology<br />
                1 College Ave<br />
                Williamsport, PA 17701
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} PCT IEEE. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
