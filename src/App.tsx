import { Loader2, Mail } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center">

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Arcanum Asia
        </h1>

        <div className="h-1 w-32 bg-gradient-to-r from-amber-500 to-amber-600 mx-auto mb-8 rounded-full"></div>

        <p className="text-xl md:text-2xl text-slate-300 mb-4 font-light">
          Website in Progress
        </p>

        <p className="text-lg text-slate-400 mb-12 max-w-lg mx-auto">
          Our website is currently under construction. Check back soon!
        </p>

        <div className="inline-flex items-center gap-2 text-slate-400 hover:text-amber-500 transition-colors duration-300">
          <Mail className="w-5 h-5" />
          <a
            href="mailto:mark@arcanumasia.com"
            className="text-sm tracking-wide uppercase font-medium"
          >
            Get in touch
          </a>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-700">
          <p className="text-sm text-slate-500">
            © 2025 Arcanum Asia. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
