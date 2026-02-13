import { motion } from 'framer-motion';
import { Instagram, Twitter, Mail, MapPin, Phone, ArrowUp, Heart } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'Instagram',
      icon: Instagram,
      href: 'https://instagram.com/1over1clothing',
    },
    {
      name: 'Twitter',
      icon: Twitter,
      href: 'https://twitter.com/1over1clothing',
    },
    {
      name: 'Email',
      icon: Mail,
      href: 'mailto:hello@1over1clothing.com',
    },
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Shop', href: '#shop' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-charcoal-dark overflow-hidden">
      {/* Top Border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute bottom-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="section-padding py-16 lg:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-gold/50">
                  <img
                    src="/images/logo.jpg"
                    alt="1Over1 Clothing Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-2xl font-bold text-gradient-gold font-display">
                  1Over1
                </span>
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-white/60 text-sm leading-relaxed mb-6"
              >
                Premium streetwear that fuses West African heritage with North American 
                street style. Founded in 2023 with a vision of cultural unity.
              </motion.p>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex gap-3"
              >
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg glass-effect flex items-center justify-center text-white/60 hover:text-gold hover:bg-gold/10 transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </motion.div>
            </div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="text-white/60 hover:text-gold transition-colors duration-300 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Products */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
                Collection
              </h4>
              <ul className="space-y-3">
                <li>
                  <a href="#shop" className="text-white/60 hover:text-gold transition-colors duration-300 text-sm">
                    Black T-Shirt
                  </a>
                </li>
                <li>
                  <a href="#shop" className="text-white/60 hover:text-gold transition-colors duration-300 text-sm">
                    Blue T-Shirt
                  </a>
                </li>
                <li>
                  <a href="#shop" className="text-white/60 hover:text-gold transition-colors duration-300 text-sm">
                    Pink T-Shirt
                  </a>
                </li>
                <li>
                  <a href="#shop" className="text-white/60 hover:text-gold transition-colors duration-300 text-sm">
                    Purple T-Shirt
                  </a>
                </li>
                <li>
                  <a href="#shop" className="text-white/60 hover:text-gold transition-colors duration-300 text-sm">
                    Red T-Shirt
                  </a>
                </li>
              </ul>
            </motion.div>

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">
                Contact Us
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <a
                    href="mailto:hello@1over1clothing.com"
                    className="text-white/60 hover:text-gold transition-colors duration-300 text-sm"
                  >
                    hello@1over1clothing.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <a
                    href="tel:+1234567890"
                    className="text-white/60 hover:text-gold transition-colors duration-300 text-sm"
                  >
                    +1 (234) 567-890
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span className="text-white/60 text-sm">
                    Lagos, Nigeria / New York, USA
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="section-padding py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Copyright */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="flex items-center gap-1 text-white/40 text-sm"
              >
                <span>&copy; {currentYear} 1Over1 Clothing.</span>
                <span className="hidden sm:inline">Made with</span>
                <Heart className="w-4 h-4 text-gold hidden sm:inline fill-gold" />
                <span className="hidden sm:inline">in Nigeria & USA</span>
              </motion.div>

              {/* Legal Links */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="flex items-center gap-6"
              >
                <a
                  href="#"
                  className="text-white/40 hover:text-gold transition-colors duration-300 text-sm"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="text-white/40 hover:text-gold transition-colors duration-300 text-sm"
                >
                  Terms of Service
                </a>
              </motion.div>

              {/* Back to Top */}
              <motion.button
                onClick={scrollToTop}
                className="flex items-center gap-2 text-white/40 hover:text-gold transition-colors duration-300 text-sm"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Back to top
                <ArrowUp className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
