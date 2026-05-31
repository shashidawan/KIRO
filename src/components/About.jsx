import { motion } from 'framer-motion'

function About() {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Decorative element */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-600/20 to-accent-500/20 blur-3xl"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-8 rounded-full border border-primary-500/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-16 rounded-full border border-accent-400/20"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-5xl md:text-6xl font-bold gradient-text">A</span>
              </div>
            </div>
          </motion.div>

          {/* Text content */}
          <div>
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="gradient-text">About Us</span>
            </motion.h2>

            <motion.p
              className="text-primary-200/70 leading-relaxed mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Aarah Digital Studio is a passion-driven creative studio based in Sri Lanka,
              dedicated to crafting unique digital identities that stand out in the
              modern landscape.
            </motion.p>

            <motion.p
              className="text-primary-200/70 leading-relaxed mb-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              As a solo creative, I bring a personal touch to every project. From brand
              identity and logo design to full website development and social media
              strategy, each piece of work is carefully crafted to tell your unique story.
            </motion.p>

            <motion.p
              className="text-primary-200/70 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              I believe that great design is not just about aesthetics - it is about
              creating meaningful connections between brands and their audiences.
              Every pixel, every color, every line of code is intentional.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
