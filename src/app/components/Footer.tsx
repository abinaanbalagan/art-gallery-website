import { Link } from "react-router";
import { Palette, Github, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black/80 border-t border-cyan-500/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Palette className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                NeoGallery
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              The premier destination for digital art collectors and creators in the new era.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4">Explore</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/gallery" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/artist-portal" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                  Artist Portal
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 rounded-lg flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5 text-cyan-400" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 rounded-lg flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5 text-cyan-400" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 rounded-lg flex items-center justify-center transition-colors"
              >
                <Github className="w-5 h-5 text-cyan-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-cyan-500/20 text-center">
          <p className="text-gray-500 text-sm">
            © 2026 NeoGallery. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
