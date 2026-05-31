import { motion } from 'framer-motion'

const services = [
  {
    title: 'Logo Design',
    description: 'Unique, memorable logos that capture the essence of your brand and leave a lasting impression.',
    icon: '✦',
  },
  {
    title: 'Branding',
    description: 'Complete brand identity systems that tell your story and connect with your audience.',
    icon: '◈',
  },
  {
    title: 'Website Design',
    description: 'Beautiful, responsive websites built with modern technologies and seamless user experiences.',
    icon: '⬡',
  },
  {
    title: 'Website Redesign',
    description: 'Transform your existing site into a modern, high-performing digital presence.',
    icon: '⟡',
  },
  {
    title: 'Social Media Design',
    description: 'Eye-catching social media content that boosts engagement and grows your following.',
    icon: '◉',
  },
  {
    title: 'SEO Optimization',
    description: 'Strategic optimization to improve your search rankings and drive organic traffic.',
    icon: '⬢',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Our Services</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
          <p className="mt-4 text-primary-200/70 max-w-lg mx-auto">
            We bring your vision to life with a range of creative and technical services
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="glass-card p-8 hover:border-primary-500/30 transition-all duration-300 group cursor-default"
            >
              <span className="text-3xl mb-4 block group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </span>
              <h3 className="text-xl font-semibold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-primary-200/60 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Services
