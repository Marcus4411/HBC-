import { motion } from 'framer-motion'

const stats = [
  { value: '20+', label: 'Years' },
  { value: '400+', label: 'Members' },
  { value: '30+', label: 'Ministries' },
]

export default function About() {
  return (
    <section id="about" className="bg-charcoal py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left — Images */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              {/* Main image */}
              <div className="relative z-10 rounded-sm overflow-hidden shadow-2xl shadow-black/40">
                <img
                  src="/IMG_6072.JPG"
                  alt="Harvest Bible Church community singing together"
                  className="w-full h-[400px] object-cover"
                  loading="lazy"
                />
              </div>

              {/* Secondary image — offset */}
              <div className="absolute -bottom-8 -right-4 md:-right-8 w-2/3 z-20 rounded-sm overflow-hidden shadow-2xl shadow-black/40 border-4 border-charcoal">
                <img
                  src="/IMG_6058.JPG"
                  alt="Members of Harvest Bible Church in fellowship"
                  className="w-full h-[200px] object-cover"
                  loading="lazy"
                />
              </div>

              {/* Stats card floating */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="absolute -top-4 -left-4 md:-left-6 z-30 bg-card-dark border border-border-dark rounded-sm p-5 shadow-xl shadow-black/30"
              >
                <div className="flex gap-6">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className="font-display text-2xl font-bold text-baby-blue">{stat.value}</p>
                      <p className="font-body text-xs text-[#A0A0A0] mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            viewport={{ once: true }}
          >
            <p className="font-body text-sm tracking-[0.3em] text-baby-blue uppercase mb-4">
              About Us
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#F5F5F5] leading-tight mb-6">
              A Family Rooted<br />
              <span className="italic text-baby-blue">in God's Word</span>
            </h2>
            <p className="font-body font-light text-[#A0A0A0] text-base md:text-lg leading-relaxed mb-6">
              For over two decades, Harvest Bible Church has been a place where
              people from all walks of life come together to worship, grow, and
              serve. We believe the Bible is the living Word of God, and we are
              passionate about teaching it faithfully so that every person can
              experience the transforming power of the Gospel.
            </p>
            <p className="font-body font-light text-[#A0A0A0] text-base md:text-lg leading-relaxed mb-8">
              Whether you are taking your first steps in faith or have been walking
              with Christ for years, you will find a home here. Our doors are open,
              our hearts are warm, and we cannot wait to meet you.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-body text-sm font-medium text-baby-blue hover:text-baby-blue-light transition-colors duration-300 group"
            >
              Learn More
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
