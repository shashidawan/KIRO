function Footer() {
  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="border-t border-primary-500/10 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Studio name */}
          <a href="#" className="text-xl font-bold gradient-text">
            Aarah Digital Studio
          </a>

          {/* Nav links */}
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-primary-200/60 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-primary-500/10 text-center">
          <p className="text-sm text-primary-200/40">
            &copy; 2024 Aarah Digital Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
