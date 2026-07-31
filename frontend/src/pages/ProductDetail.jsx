import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Button from '../components/Button'
import useCartStore from '../store/cartStore'

export default function ProductDetail() {
    const { id } = useParams()
    const [product, setProduct] = useState(null)
    const [selectedSize, setSelectedSize] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const addItem = useCartStore((state) => state.addItem)

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/products/${id}`)
            .then((res) => {
                if (!res.ok) throw new Error('Product not found')
                return res.json()
            })
            .then((data) => {
                setProduct(data)
                setLoading(false)
            })
            .catch((err) => {
                setError(err.message)
                setLoading(false)
            })
    }, [id])

    if (loading) {
        return (
            <main className="flex-1 flex items-center justify-center bg-ivory">
                <p className="font-sans text-charcoal-text">Loading piece...</p>
            </main>
        )
    }

    if (error || !product) {
        return (
            <main className="flex-1 flex items-center justify-center bg-ivory">
                <p className="font-sans text-burgundy">{error || 'Product not found'}</p>
            </main>
        )
    }

    return (
        <main className="flex-1 bg-ivory px-8 py-16">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">

                <div className="aspect-[3/4] overflow-hidden bg-sand">
                    <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="flex flex-col gap-6">
                    <div>
                        <h1 className="font-serif text-3xl text-charcoal-text">{product.name}</h1>
                        <p className="font-sans text-xl text-charcoal-text/80 mt-2">
                            ₦{(product.price / 100).toLocaleString()}
                        </p>
                    </div>

                    <p className="font-sans text-charcoal-text/70 leading-relaxed">
                        {product.description}
                    </p>

                    <div className="font-sans text-sm text-charcoal-text/60">
                        <span className="font-medium">Fabric:</span> {product.fabric}
                    </div>

                    <div className="font-sans text-sm text-charcoal-text/60">
                        <span className="font-medium">Made to order</span> — approx. {product.leadTimeDays} days lead time
                    </div>

                    {product.sizes.length > 0 && (
                        <div>
                            <p className="font-sans text-sm uppercase tracking-wide text-charcoal-text mb-2">
                                Select Size
                            </p>
                            <div className="flex gap-2">
                                {product.sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`px-4 py-2 font-sans text-sm border transition-colors ${selectedSize === size
                                                ? 'bg-burgundy text-ivory border-burgundy'
                                                : 'border-charcoal-text/30 text-charcoal-text hover:border-burgundy'
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="mt-4">
                        {product.isBespokeOnly ? (
                            <Button variant="primary">Request Bespoke Consultation</Button>
                        ) : (
                            <Button
                                variant="primary"
                                disabled={product.sizes.length > 0 && !selectedSize}
                                onClick={() => addItem(product, selectedSize)}
                            >
                                Add to Cart
                            </Button>
                        )}
                    </div>

                    <div className="border-t border-charcoal-text/10 pt-4">
                        <p className="font-sans text-sm text-charcoal-text/60">
                            Have specific measurements or fabric preferences? We welcome custom requests on any piece.
                        </p>
                    </div>
                </div>

            </div>
        </main>
    )
}