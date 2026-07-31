import { Link } from 'react-router-dom'
import Button from '../components/Button'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'



export default function Home() {
  const [featured, setFeatured] = useState([])

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/products`)
      .then((res) => res.json())
      .then((data) => setFeatured(data.slice(0, 3)))
      .catch(() => setFeatured([]))
  }, [])

  return (
    <main className="flex-1 bg-ivory">

      {/* Hero */}
      <section className="relative h-[90vh] min-h-[600px] flex items-end overflow-hidden">
        <img
          src="https://placehold.co/1600x1000/E8DFD3/2B2622?text=Esv.ng+Hero+Image"
          alt="Esv.ng — bespoke fashion"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-text/60 via-transparent to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="relative z-10 px-8 md:px-16 pb-16 max-w-2xl"
        >
          <h1 className="font-serif text-4xl md:text-6xl text-ivory leading-tight">
            Made for the woman who is still becoming
          </h1>
          <p className="font-sans text-ivory/80 mt-4 max-w-md">
            Contemporary pieces built on structure and flow — fashion as personal armor, tailored to your story.
          </p>
        </motion.div>
      </section>

      {/* Brand Story Teaser */}
      <section className="px-8 md:px-16 py-24 max-w-3xl mx-auto text-center">
        <p className="font-serif text-2xl md:text-3xl text-charcoal-text leading-relaxed italic">
          "Every piece begins with a question: who are you becoming, and what does she need to feel whole?"
        </p>
        <p className="font-sans text-sm uppercase tracking-wide text-charcoal-text/60 mt-6">
          — Mariam Owolabi, Creative Director
        </p>
        <Link to="/about" className="inline-block mt-8">
          <Button variant="secondary">Our Story</Button>
        </Link>
      </section>

      {/* The Philosophy */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="bg-charcoal-text text-ivory px-8 md:px-16 py-24"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl leading-tight">
              Structure holds you.<br />Flow lets you move.
            </h2>
          </div>
          <div className="flex flex-col gap-6">
            <p className="font-sans text-bone leading-relaxed">
              Every Esv.ng piece lives in the tension between the two — sharp tailoring that gives you
              shape and confidence, paired with fabric and movement that lets you still feel like yourself.
            </p>
            <p className="font-sans text-bone leading-relaxed">
              This isn't fashion as costume. It's fashion as armor — built around your body, your story,
              and the woman you're still becoming.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Featured Collection — asymmetric layout */}
      {featured.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="px-8 md:px-16 py-24 max-w-6xl mx-auto"
        >
          <h2 className="font-serif text-3xl text-charcoal-text mb-12 text-center">
            New This Season
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* First item — large, spans more columns */}
            <Link to={`/shop/${featured[0].id}`} className="md:col-span-7 group">
              <div className="aspect-[4/5] overflow-hidden bg-sand mb-4">
                <img
                  src={featured[0].images[0]}
                  alt={featured[0].name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-serif text-xl text-charcoal-text">{featured[0].name}</h3>
              <p className="font-sans text-sm text-charcoal-text/60 mt-1">
                ₦{(featured[0].price / 100).toLocaleString()}
              </p>
            </Link>

            {/* Remaining items — stacked smaller, in the narrower column */}
            <div className="md:col-span-5 flex flex-col gap-6">
              {featured.slice(1).map((product) => (
                <Link to={`/shop/${product.id}`} key={product.id} className="group flex gap-4">
                  <div className="w-32 aspect-[3/4] overflow-hidden bg-sand flex-shrink-0">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h3 className="font-serif text-lg text-charcoal-text">{product.name}</h3>
                    <p className="font-sans text-sm text-charcoal-text/60 mt-1">
                      ₦{(product.price / 100).toLocaleString()}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/shop">
              <Button variant="secondary">View Full Collection</Button>
            </Link>
          </div>
        </motion.section>
      )}

      {/* Lookbook / Instagram teaser */}
      <section className="px-8 md:px-16 py-24 bg-sand/40">
        <h2 className="font-serif text-3xl text-charcoal-text mb-12 text-center">
          From the Studio
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="aspect-square bg-bone overflow-hidden">
              <img
                src={`https://placehold.co/400x400/DCD3C3/2B2622?text=Studio+${n}`}
                alt={`Studio moment ${n}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <p className="font-sans text-sm text-charcoal-text/60">
            Follow the process on Instagram
          </p>
        </div>
      </section>

    </main>
  )
}