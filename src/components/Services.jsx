import { motion } from 'framer-motion'

const services = [
  {
    day: 'Sunday',
    time: '09:00 AM',
    name: 'Bible Study/ Membership Class',
    description: "A contemplative service to begin your Lord's Day with prayer, hymns, and a message from the Word.",
  },
  {
    day: 'Sunday',
    time: '10:00 AM',
    name: 'Main Service',
    description: "Our flagship gathering with vibrant praise, expository preaching, and children's ministry.",
  },
  {
    day: 'Wednesday',
    time: '17:30 PM',
    name: 'Midweek Bible Study',
    description: 'Dive deeper into Scripture together. Small groups, prayer, and fellowship for all ages.',
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-charcoal py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.3em] text-baby-blue uppercase mb-4">
            Join Us
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#F5F5F5]">
            Gather With Us
          </h2>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="bg-card-dark border border-border-dark border-l-4 border-l-baby-blue rounded-sm p-8 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30 transition-all duration-300"
            >
              <p className="font-body text-baby-blue text-sm font-medium uppercase tracking-wider mb-1">
                {service.day}
              </p>
              <p className="font-display text-3xl font-bold text-[#F5F5F5] mb-2">
                {service.time}
              </p>
              <h3 className="font-display text-xl text-[#F5F5F5] mb-3">
                {service.name}
              </h3>
              <p className="font-body font-light text-[#A0A0A0] text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Full-width image strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative rounded-sm overflow-hidden"
        >
          <img
            src="/IMG_6121.JPG"
            alt="Harvest Bible Church worship service"
            className="w-full h-[300px] md:h-[400px] object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70 flex items-center justify-center">
            <p className="font-display text-2xl md:text-4xl text-white text-center px-6 leading-relaxed italic">
              "All are welcome. No matter where you are<br className="hidden md:block" /> in your journey."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
