import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Globe, Palette, Heart, Award } from 'lucide-react';

const About = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const features = [
    {
      icon: Globe,
      title: 'Cultural Fusion',
      description: 'Blending West African traditions with North American street style for a unique aesthetic.',
    },
    {
      icon: Palette,
      title: 'Authentic Design',
      description: 'Each piece is thoughtfully designed to represent the beauty of dual heritage.',
    },
    {
      icon: Heart,
      title: 'Quality Craftsmanship',
      description: 'Premium materials with long-lasting prints that tell a story with every wear.',
    },
    {
      icon: Award,
      title: 'Unique Blueprint',
      description: 'Distinctive designs you won\'t find anywhere else, created with passion and vision.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-charcoal-dark overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <motion.div
          className="absolute top-1/4 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="relative z-10 section-padding">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 lg:mb-24"
        >
          <span className="inline-block text-gold text-sm font-medium uppercase tracking-[0.2em] mb-4">
            Our Story
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6">
            Born From <span className="text-gradient-gold font-display italic">Passion</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full" />
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20 lg:mb-32">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              {/* Main Image */}
              <img
                src="/images/lagos-city.png"
                alt="Lagos City, Nigeria - Cultural Inspiration"
                className="w-full h-full object-cover"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/80 via-transparent to-transparent" />
              
              {/* Caption */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass-effect rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                      <span className="text-gold text-xl">🇳🇬</span>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">Lagos, Nigeria</div>
                      <div className="text-xs text-white/60">Where it all began</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Frame */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-gold/30 rounded-tl-2xl" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-gold/30 rounded-br-2xl" />
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <h3 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-white leading-tight">
              A Vision of <span className="text-gold">Cultural Unity</span>
            </h3>
            
            <p className="text-white/70 leading-relaxed text-base lg:text-lg">
              1Over1 was founded in 2023 by a Nigerian-American designer whose curious passion 
              and vision led to the creation of something truly unique. Growing up between two 
              worlds, he saw an opportunity to bridge the gap between West African cultural 
              heritage and North American street style.
            </p>
            
            <p className="text-white/70 leading-relaxed text-base lg:text-lg">
              Each design is a carefully orchestrated blueprint that celebrates the richness of 
              Nigerian culture while embracing the boldness of American street fashion. The result 
              is a collection that speaks to those who proudly carry multiple identities and 
              refuse to choose just one.
            </p>

            <p className="text-white/70 leading-relaxed text-base lg:text-lg">
              Our long-lasting prints are more than just designs—they're statements of identity, 
              conversations starters, and symbols of a new generation that embraces its roots while 
              reaching for the future.
            </p>

            {/* Signature */}
            <div className="pt-4 border-t border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gold/50">
                  <img
                    src="/images/logo.jpg"
                    alt="1Over1 Founder"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-white font-medium">Founder & Designer</div>
                  <div className="text-gold text-sm">1Over1 Clothing</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative p-6 lg:p-8 rounded-2xl glass-effect hover:bg-white/10 transition-all duration-500"
              whileHover={{ y: -5 }}
            >
              {/* Icon */}
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors duration-300">
                <feature.icon className="w-6 h-6 lg:w-7 lg:h-7 text-gold" />
              </div>

              {/* Content */}
              <h4 className="text-lg lg:text-xl font-bold text-white mb-3">
                {feature.title}
              </h4>
              <p className="text-white/60 text-sm lg:text-base leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 rounded-2xl bg-gold/5" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
