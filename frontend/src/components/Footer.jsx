export default function Footer() {
  return (
    <footer className="bg-charcoal-text text-ivory px-8 py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        <div>
          <h3 className="font-serif text-2xl mb-4">Esv.ng</h3>
          <p className="font-sans text-sm text-bone leading-relaxed">
            Bespoke pieces for the woman who is still becoming. Structure and flow, made personal.
          </p>
        </div>

        <div>
          <h4 className="font-sans text-sm uppercase tracking-wide mb-4 text-blush">Explore</h4>
          <ul className="flex flex-col gap-2 font-sans text-sm text-bone">
            <li><a href="/shop" className="hover:text-ivory transition-colors">Shop</a></li>
            <li><a href="/bespoke" className="hover:text-ivory transition-colors">Bespoke Orders</a></li>
            <li><a href="/about" className="hover:text-ivory transition-colors">The Designer</a></li>
            <li><a href="/contact" className="hover:text-ivory transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-sm uppercase tracking-wide mb-4 text-blush">Stay Close</h4>
          <p className="font-sans text-sm text-bone mb-4">
            Join our list for new pieces and studio notes.
          </p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 bg-transparent border border-bone px-3 py-2 text-sm text-ivory placeholder:text-bone focus:outline-none focus:border-ivory"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-burgundy text-ivory text-sm uppercase tracking-wide hover:bg-burgundy-dark transition-colors"
            >
              Join
            </button>
          </form>
        </div>

      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-bone/20 flex justify-between font-sans text-xs text-bone">
        <span>© 2026 Esv.ng. All rights reserved.</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-ivory transition-colors">Instagram</a>
          <a href="#" className="hover:text-ivory transition-colors">WhatsApp</a>
        </div>
      </div>
    </footer>
  )
}