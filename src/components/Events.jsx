import { motion } from 'framer-motion'

const events = [
  {
    image: '/IMG_6127.JPG',
    alt: 'Harvest Bible Church worship night',
    date: 'May 24, 2026',
    title: 'Night of Worship',
    description: 'An evening of praise, prayer, and powerful worship. Bring your family and friends for a night that will lift your spirit and draw you closer to God.',
  },
  {
    image: '/IMG_6132.JPG',
    alt: 'Harvest Bible Church community outreach',
    date: 'June 7, 2026',
    title: 'Community Outreach Day',
    description: "Join us as we take the love of Christ into our neighborhoods. Food distribution, kids' activities, free health screenings, and the Gospel for all.",
  },
  {
    image: '/IMG_6125.JPG',
    alt: 'Harvest Bible Church women fellowship',
    date: 'June 21, 2026',
    title: 'Women Invitation Sunday',
    description: 'Three days of adventure, worship, and life-changing teaching for young people ages 13–19. Spaces are limited — register today!',
  },
]

export default function Events() {
  return (
    <section id="events" className="bg-[#111111] py-24 md:py-32">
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
            What&apos;s Happening
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#F5F5F5]">
            Upcoming Events
          </h2>
        </motion.div>

        {/* Event Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="bg-card-dark border border-border-dark rounded-sm overflow-hidden group hover:border-baby-blue/20 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={event.image}
                  alt={event.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card-dark/60 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="inline-block font-body text-xs font-semibold tracking-wider uppercase bg-baby-blue text-charcoal px-3 py-1 rounded-sm mb-4">
                  {event.date}
                </span>
                <h3 className="font-display text-xl md:text-2xl text-[#F5F5F5] mb-3">
                  {event.title}
                </h3>
                <p className="font-body font-light text-[#A0A0A0] text-sm leading-relaxed mb-4">
                  {event.description}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 font-body text-sm font-medium text-baby-blue hover:text-baby-blue-light transition-colors duration-300 group/link"
                >
                  Learn More
                  <span className="group-hover/link:translate-x-1 transition-transform duration-300">→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
