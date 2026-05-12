import { motion } from 'framer-motion'

const photos = [
  {
    src: '/IMG_6061.JPG',
    alt: 'Harvest Bible Church worship service',
  },
  {
    src: '/IMG_6063.JPG',
    alt: 'Members of Harvest Bible Church in fellowship',
  },
  {
    src: '/IMG_6067.JPG',
    alt: 'Church community gathering',
  },
  {
    src: '/IMG_6070.JPG',
    alt: 'Harvest Bible Church celebration',
  },
  {
    src: '/IMG_6109.JPG',
    alt: 'Outdoor gathering at Harvest Bible Church',
  },
  {
    src: '/IMG_6122.JPG',
    alt: 'Congregation gathered in worship and community',
  },
]

export default function Gallery() {
  return (
    <section className="bg-charcoal py-24 md:py-32">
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
            Our Community
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#F5F5F5]">
            Life at Harvest
          </h2>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="break-inside-avoid relative group rounded-sm overflow-hidden cursor-pointer"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  index % 3 === 0 ? 'h-[350px]' : index % 3 === 1 ? 'h-[250px]' : 'h-[300px]'
                }`}
                loading="lazy"
              />
              {/* Baby blue tint overlay on hover */}
              <div className="absolute inset-0 bg-baby-blue/0 group-hover:bg-baby-blue/20 transition-colors duration-500" />
              {/* Gradient for text */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
