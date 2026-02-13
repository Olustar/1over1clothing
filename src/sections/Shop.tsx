import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ShoppingBag, Check, Star, ArrowRight } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  color: string;
  colorName: string;
  image: string;
  stripeLink: string;
  price: string;
}

const Shop = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  const products: Product[] = [
    {
      id: 'black',
      name: 'Black 1Over1 Brand T-Shirt',
      color: 'from-gray-800 to-gray-900',
      colorName: 'Midnight Black',
      image: '/images/tshirt-black.png',
      stripeLink: 'https://buy.stripe.com/aFa28ka6y3zUayPfcm3VC03',
      price: '$65.00',
    },
    {
      id: 'blue',
      name: 'Blue 1Over1 Brand T-Shirt',
      color: 'from-blue-600 to-blue-800',
      colorName: 'Royal Blue',
      image: '/images/tshirt-blue.png',
      stripeLink: 'https://buy.stripe.com/8x27sE2E63zU9uLd4e3VC02',
      price: '$65.00',
    },
    {
      id: 'pink',
      name: 'Pink 1Over1 Brand T-Shirt',
      color: 'from-pink-400 to-pink-600',
      colorName: 'Coral Pink',
      image: '/images/tshirt-pink.png',
      stripeLink: 'https://buy.stripe.com/cNidR2guWfiC8qHaW63VC04',
      price: '$65.00',
    },
    {
      id: 'purple',
      name: 'Purple 1Over1 Brand T-Shirt',
      color: 'from-purple-500 to-purple-700',
      colorName: 'Royal Purple',
      image: '/images/tshirt-purple.png',
      stripeLink: 'https://buy.stripe.com/purple-tshirt',
      price: '$65.00',
    },
    {
      id: 'red',
      name: 'Red 1Over1 Brand T-Shirt',
      color: 'from-red-500 to-red-700',
      colorName: 'Crimson Red',
      image: '/images/tshirt-red.png',
      stripeLink: 'https://buy.stripe.com/bJecMYbaC4DY8qH1lw3VC00',
      price: '$65.00',
    },
  ];

  const features = [
    'Premium cotton blend',
    'Long-lasting print',
    'Cultural design elements',
    'Comfortable fit',
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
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
      id="shop"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-charcoal overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

        {/* Animated Orbs */}
        <motion.div
          className="absolute top-1/3 left-1/4 w-64 h-64 bg-gold/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gold/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.2, 0.4],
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
          className="text-center mb-16 lg:mb-20"
        >
          <span className="inline-block text-gold text-sm font-medium uppercase tracking-[0.2em] mb-4">
            Collection
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6">
            Shop <span className="text-gradient-gold font-display italic">1Over1</span>
          </h2>
          <p className="text-white/60 text-base lg:text-lg max-w-2xl mx-auto">
            Choose your color. Express your heritage. Each piece is crafted with premium
            materials and designed to make a statement.
          </p>
          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Featured Product Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 lg:mb-20"
        >
          <div className="relative rounded-3xl overflow-hidden glass-effect">
            <div className="grid lg:grid-cols-2 gap-8 p-6 lg:p-12">
              {/* Image */}
              <div className="relative flex items-center justify-center">
                <motion.div
                  className="relative w-64 h-80 lg:w-80 lg:h-96"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <img
                    src="/images/model-pink.jpg"
                    alt="Featured 1Over1 T-Shirt"
                    className="w-full h-full object-contain"
                  />
                </motion.div>
                {/* Badge */}
                <div className="absolute top-4 left-4 bg-gold text-charcoal-dark px-4 py-2 rounded-full text-sm font-bold">
                  BESTSELLER
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center">
                <h3 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-4">
                  The Signature Collection
                </h3>
                <p className="text-white/60 mb-6 leading-relaxed">
                  Our flagship rugby-style polo features the iconic striped design with
                  cultural elements—the palm tree, eagle, and Nigerian flag—representing
                  the fusion of two worlds in one premium garment.
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-gold flex-shrink-0" />
                      <span className="text-white/70 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                    ))}
                  </div>
                  <span className="text-white/60 text-sm">5.0 (12 reviews)</span>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-3xl lg:text-4xl font-bold text-gold">$65.00</span>
                  <span className="text-white/40 line-through">$85.00</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              className="group relative"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div className="relative rounded-2xl overflow-hidden glass-effect hover:bg-white/10 transition-all duration-500">
                {/* Product Image */}
                <div className="relative aspect-[3/4] p-6 flex items-center justify-center bg-gradient-to-b from-white/5 to-transparent">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain"
                    animate={{
                      scale: hoveredProduct === product.id ? 1.05 : 1,
                    }}
                    transition={{ duration: 0.4 }}
                  />

                  {/* Color Indicator */}
                  <div className="absolute top-4 right-4">
                    <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${product.color} border-2 border-white/20`} />
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-5">
                  <div className="text-xs text-gold uppercase tracking-wider mb-2">
                    {product.colorName}
                  </div>
                  <h4 className="text-white font-medium mb-3 line-clamp-2">
                    {product.name}
                  </h4>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gold">{product.price}</span>
                    <motion.a
                      href={product.stripeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gold text-charcoal-dark rounded-lg text-sm font-semibold hover:bg-gold-light transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Buy
                    </motion.a>
                  </div>
                </div>

                {/* Hover Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gold/10 pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredProduct === product.id ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 lg:mt-20 text-center"
        >
          <div className="glass-effect rounded-2xl p-8 lg:p-12 inline-block max-w-2xl">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Can't Decide?
            </h3>
            <p className="text-white/60 mb-6">
              Get the complete collection and save. Perfect for gifting or building
              your 1Over1 wardrobe.
            </p>
            <motion.a
              href="https://buy.stripe.com/bJecMYbaC4DY8qH1lw3VC00"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Shop Complete Collection
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Shop;
