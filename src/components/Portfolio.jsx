import { motion } from 'framer-motion'

/* 
  Portfolio placeholder cards - replace gradient backgrounds 
  with real project images when ready.
*/
const projects = [
  { id: 1, title: 'Project 1', gradient: 'from-primary-600 to-accent-500' },
  { id: 2, title: 'Project 2', gradient: 'from-accent-500 to-primary-500' },
  { id: 3, title: 'Project 3', gradient: 'from-primary-700 to-primary-400' },
  { id: 4, title: 'Project 4', gradient: 'from-accent-600 to-primary-600' },
  { id: 5, title: 'Project 5', gradient: 'from-primary-500 to-accent-400' },
  { id: 6, title: 'Project 6', gradient: 'from-primary-800 to-accent-500' },
  { id: 7, title: 'Project 7', gradient: 'from-accent-400 to-primary-700' },
  { id: 8, title: 'Project 8', gradient: 'from-primary-600 to-primary-900' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

function Portfolio() {
  return (
    <section id="portfolio" className="section-padding bg-dark-900/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gradient-text">Our Portfolio</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
          <p className="mt-4 text-primary-200/70 max-w-lg mx-auto">
            A selection of our recent creative work
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -5 }}
              className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-80 group-hover:opacity-100 transition-opacity duration-300`}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-semibold text-lg opacity-70 group-hover:opacity-100 transition-opacity">
                  {project.title}
                </span>
              </div>
              <div className="absolute inset-0 rounded-xl ring-1 ring-white/10 group-hover:ring-white/30 group-hover:shadow-lg group-hover:shadow-primary-500/20 transition-all duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Portfolio
