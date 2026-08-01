import { motion } from 'framer-motion'

export default function About() {
  return (
    <main className="flex-1 bg-ivory">

      {/* Hero image + intro */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden">
        <img
          src="https://placehold.co/1600x900/DCD3C3/2B2622?text=Mariam+Owolabi"
          alt="Mariam Owolabi, Creative Director of Esv.ng"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-text/70 via-transparent to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="relative z-10 px-8 md:px-16 pb-12"
        >
          <h1 className="font-serif text-4xl md:text-5xl text-ivory">The Designer</h1>
        </motion.div>
      </section>

      {/* Her story */}
      {/* Her story */}
      <section className="px-8 md:px-16 py-24 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="aspect-[4/5] overflow-hidden bg-sand order-2 md:order-1">
          <img
            src="https://placehold.co/600x750/E8DFD3/2B2622?text=In+the+Studio"
            alt="Mariam Owolabi working in her studio"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="order-1 md:order-2">
          <p className="font-serif text-xl md:text-2xl text-charcoal-text leading-relaxed italic mb-8">
            "I didn't set out to build a fashion brand. I set out to build armor — for myself first,
            and then for every woman who's ever had to hold herself together in public while still
            falling apart quietly in private."
          </p>

          <div className="flex flex-col gap-6 font-sans text-charcoal-text/80 leading-relaxed">
            <p>
              Mariam's story doesn't start with a childhood love of fabric and needle. When she was
              first asked to learn tailoring, she resisted. It wasn't her thing, not at first. What
              changed this was making pieces for herself, for the events and moments in her own life.
            </p>
            <p>
              That's when she noticed something: she'd always known what suited her, what fit her body
              and her personality, long before she had the skill to make it herself.
            </p>
            <p>
              That instinct, for knowing yourself even before you have the words for it, became the
              foundation of Esv.ng. Sewing then became more than a craft.
            </p>
            <p>
              It's still where she goes when the world feels like too much.
            </p>
            <p>
              There's a particular satisfaction she gets in creating something out of nothing, and an
              even deeper pride in watching a piece she created move through the world on someone else.
            </p>
          </div>
        </div>
      </section>

      {/* Process / craftsmanship */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="bg-sand/40 px-8 md:px-16 py-24"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="aspect-[4/3] overflow-hidden bg-bone mb-5">
              <img
                src="https://placehold.co/400x300/DCD3C3/2B2622?text=Consultation"
                alt="Consultation process"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="font-serif text-xl text-charcoal-text mb-3">01. Consultation</h2>
            <p className="font-sans text-sm text-charcoal-text/70 leading-relaxed">
              Every Contemporary piece starts with a conversation — about the occasion, the feeling
              you're chasing, and the parts of yourself you want the piece to hold.
            </p>
          </div>

          <div>
            <div className="aspect-[4/3] overflow-hidden bg-bone mb-5">
              <img
                src="https://placehold.co/400x300/DCD3C3/2B2622?text=Pattern+%26+Fabric"
                alt="Pattern and fabric selection process"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="font-serif text-xl text-charcoal-text mb-3">02. Pattern & Fabric</h2>
            <p className="font-sans text-sm text-charcoal-text/70 leading-relaxed">
              Measurements are taken with care, and fabric is chosen to match both the silhouette
              and the story — structure where you need it, flow where you don't.
            </p>
          </div>

          <div>
            <div className="aspect-[4/3] overflow-hidden bg-bone mb-5">
              <img
                src="https://placehold.co/400x300/DCD3C3/2B2622?text=Construction"
                alt="Garment construction process"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="font-serif text-xl text-charcoal-text mb-3">03. Construction</h2>
            <p className="font-sans text-sm text-charcoal-text/70 leading-relaxed">
              Each piece is hand-finished in the studio, with fittings along the way to make sure
              it moves the way you do — not just the way it looks on a hanger.
            </p>
          </div>
        </div>
      </motion.section>

    </main>
  )
}