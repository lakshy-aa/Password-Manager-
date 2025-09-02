const Footer = () => {
  return (
   <footer className="w-full bg-gradient-to-r from-black via-slate-900 to-black border-t border-green-700 text-green-400 py-6">
  <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between text-sm">
    
    {/* Left Text */}
    <p className="mb-3 sm:mb-0 text-center sm:text-left">
      &copy; {new Date().getFullYear()} <span className="font-semibold">PASS OP</span>. All rights reserved.
    </p>
    
    {/* Footer Links */}
    <div className="flex flex-wrap justify-center sm:justify-end gap-4">
      <a href="#" className="hover:text-white transition-colors duration-200">Privacy</a>
      <a href="#" className="hover:text-white transition-colors duration-200">Terms</a>
      <a href="#" className="hover:text-white transition-colors duration-200">Support</a>
    </div>
    
  </div>
</footer>

  );
};

export default Footer;
