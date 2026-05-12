import { motion } from 'framer-motion'

const sermons = [
  {
    series: 'The Gospel of John',
    title: 'Light in the Darkness',
    speaker: 'Pastor Daniel Mwale',
    date: 'May 4, 2025',
  },
  {
    series: 'Walking by Faith',
    title: 'When God Seems Silent',
    speaker: 'Pastor Daniel Mwale',
    date: 'April 27, 2025',
  },
  {
    series: 'The Gospel of John',
    title: 'Living Water for a Thirsty Soul',
    speaker: 'Elder Joseph Banda',
    date: 'April 20, 2025',
  },
  {
    series: 'Family Foundations',
    title: 'Raising Children in Grace',
    speaker: 'Pastor Daniel Mwale',
    date: 'April 13, 2025',
  },
]

export default function Sermons() {
  return (
    <section id="sermons" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background image */}
      <img
        src="/IMG_6194.JPG"
        alt=""
        className="absolute inset-0 object-cover w-full h-full opacity-[0.08]"
        loading="lazy"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/95 to-charcoal" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.3em] text-baby-blue uppercase mb-4">
            The Word
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#F5F5F5]">
            Recent Messages
          </h2>
        </motion.div>

        {/* Sermon Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {sermons.map((sermon, index) => (
            <motion.div
              key={sermon.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="bg-card-dark/80 backdrop-blur-sm border border-border-dark rounded-sm p-8 hover:border-baby-blue/30 transition-all duration-300 group"
            >
              <span className="inline-block font-body text-xs tracking-wider uppercase text-charcoal bg-baby-blue px-3 py-1 rounded-sm font-medium mb-4">
                {sermon.series}
              </span>
              <h3 className="font-display text-2xl md:text-3xl text-[#F5F5F5] mb-3 group-hover:text-baby-blue-light transition-colors duration-300">
                {sermon.title}
              </h3>
              <p className="font-body text-sm text-[#A0A0A0] mb-5">
                {sermon.speaker} · {sermon.date}
              </p>
              <button className="inline-flex items-center gap-2 px-5 py-2.5 border border-baby-blue/50 text-baby-blue text-sm font-body font-medium rounded-sm hover:bg-baby-blue hover:text-charcoal transition-all duration-300">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                Listen
              </button>
            </motion.div>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 font-body text-sm font-medium text-baby-blue hover:text-baby-blue-light transition-colors duration-300 group"
          >
            View All Sermons
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
