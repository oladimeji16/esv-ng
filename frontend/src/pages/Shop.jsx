import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/products`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch products')
        return res.json()
      })
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <main className="flex-1 flex items-center justify-center bg-ivory">
        <p className="font-sans text-charcoal-text">Loading collection...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="flex-1 flex items-center justify-center bg-ivory">
        <p className="font-sans text-burgundy">Something went wrong: {error}</p>
      </main>
    )
  }

  return (
    <main className="flex-1 bg-ivory px-8 py-16">
      <h1 className="font-serif text-4xl text-charcoal-text mb-12 text-center">
        The Collection
      </h1>

      {products.length === 0 ? (
        <p className="font-sans text-charcoal-text/60 text-center">
          New pieces are being added soon — check back shortly.
        </p>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <Link to={`/shop/${product.id}`} key={product.id} className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden bg-sand mb-4">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h2 className="font-serif text-lg text-charcoal-text">{product.name}</h2>
              <p className="font-sans text-sm text-charcoal-text/70 mt-1">
                ₦{(product.price / 100).toLocaleString()}
              </p>
              {product.isBespokeOnly && (
                <span className="inline-block mt-2 font-sans text-xs uppercase tracking-wide text-burgundy">
                  Bespoke Only
                </span>
              )}
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}