import { useState, useEffect } from 'react'
import { apiFetch } from '../utils/api'
import Button from '../components/Button'

const emptyForm = {
    name: '',
    description: '',
    category: '',
    price: '',
    fabric: '',
    sizes: '',
    isBespokeOnly: false,
    stockStatus: 'in_stock',
    leadTimeDays: '14',
}

export default function AdminProducts() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [form, setForm] = useState(emptyForm)
    const [editingId, setEditingId] = useState(null)
    const [submitting, setSubmitting] = useState(false)

    const loadProducts = () => {
        setLoading(true)
        apiFetch('/products')
            .then((data) => {
                setProducts(data)
                setLoading(false)
            })
            .catch((err) => {
                setError(err.message)
                setLoading(false)
            })
    }

    useEffect(() => {
        loadProducts()
    }, [])

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
    }

    const startEdit = (product) => {
        setEditingId(product.id)
        setForm({
            name: product.name,
            description: product.description,
            category: product.category,
            price: String(product.price / 100), // show naira, not kobo, while editing
            fabric: product.fabric,
            sizes: product.sizes.join(', '),
            isBespokeOnly: product.isBespokeOnly,
            stockStatus: product.stockStatus,
            leadTimeDays: String(product.leadTimeDays),
        })
    }

    const cancelEdit = () => {
        setEditingId(null)
        setForm(emptyForm)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSubmitting(true)
        setError(null)

        const payload = {
            name: form.name,
            description: form.description,
            category: form.category,
            price: Math.round(parseFloat(form.price) * 100), // naira -> kobo
            fabric: form.fabric,
            sizes: form.sizes
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean),
            images: ['https://placehold.co/600x800?text=' + encodeURIComponent(form.name || 'Product')],
            isBespokeOnly: form.isBespokeOnly,
            stockStatus: form.stockStatus,
            leadTimeDays: parseInt(form.leadTimeDays, 10),
        }

        try {
            if (editingId) {
                await apiFetch(`/products/${editingId}`, {
                    method: 'PUT',
                    body: JSON.stringify(payload),
                })
            } else {
                await apiFetch('/products', {
                    method: 'POST',
                    body: JSON.stringify(payload),
                })
            }
            cancelEdit()
            loadProducts()
        } catch (err) {
            setError(err.message)
        } finally {
            setSubmitting(false)
        }
    }

    const handleDelete = async (id) => {
        if (!confirm('Delete this product? This cannot be undone.')) return

        try {
            await apiFetch(`/products/${id}`, { method: 'DELETE' })
            loadProducts()
        } catch (err) {
            setError(err.message)
        }
    }

    return (
        <main className="flex-1 bg-ivory px-8 py-12">
            <div className="max-w-5xl mx-auto">
                <h1 className="font-serif text-3xl text-charcoal-text mb-8">Manage Products</h1>

                {/* Add/Edit form */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-sand/40 p-6 mb-10 flex flex-col gap-4"
                >
                    <h2 className="font-serif text-xl text-charcoal-text">
                        {editingId ? 'Edit Product' : 'Add New Product'}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            name="name"
                            placeholder="Product name"
                            required
                            value={form.name}
                            onChange={handleChange}
                            className="border border-charcoal-text/20 px-4 py-2 font-sans"
                        />
                        <input
                            name="category"
                            placeholder="Category (e.g. Dresses)"
                            required
                            value={form.category}
                            onChange={handleChange}
                            className="border border-charcoal-text/20 px-4 py-2 font-sans"
                        />
                        <input
                            name="price"
                            type="number"
                            step="0.01"
                            placeholder="Price in Naira (e.g. 85000)"
                            required
                            value={form.price}
                            onChange={handleChange}
                            className="border border-charcoal-text/20 px-4 py-2 font-sans"
                        />
                        <input
                            name="fabric"
                            placeholder="Fabric"
                            required
                            value={form.fabric}
                            onChange={handleChange}
                            className="border border-charcoal-text/20 px-4 py-2 font-sans"
                        />
                        <input
                            name="sizes"
                            placeholder="Sizes, comma-separated (e.g. S, M, L)"
                            value={form.sizes}
                            onChange={handleChange}
                            className="border border-charcoal-text/20 px-4 py-2 font-sans md:col-span-2"
                        />
                    </div>

                    <textarea
                        name="description"
                        placeholder="Description"
                        required
                        rows={3}
                        value={form.description}
                        onChange={handleChange}
                        className="border border-charcoal-text/20 px-4 py-2 font-sans resize-none"
                    />

                    <div className="flex flex-wrap gap-4 items-center">
                        <label className="flex items-center gap-2 font-sans text-sm text-charcoal-text">
                            <input
                                type="checkbox"
                                name="isBespokeOnly"
                                checked={form.isBespokeOnly}
                                onChange={handleChange}
                            />
                            Bespoke only
                        </label>

                        <select
                            name="stockStatus"
                            value={form.stockStatus}
                            onChange={handleChange}
                            className="border border-charcoal-text/20 px-3 py-2 font-sans text-sm bg-ivory"
                        >
                            <option value="in_stock">In Stock</option>
                            <option value="made_to_order">Made to Order</option>
                            <option value="sold_out">Sold Out</option>
                        </select>

                        <input
                            name="leadTimeDays"
                            type="number"
                            value={form.leadTimeDays}
                            onChange={handleChange}
                            className="border border-charcoal-text/20 px-3 py-2 font-sans text-sm w-32"
                            placeholder="Lead time (days)"
                        />
                    </div>

                    {error && <p className="font-sans text-sm text-burgundy">{error}</p>}

                    <div className="flex gap-3">
                        <Button type="submit" variant="primary" disabled={submitting}>
                            {submitting ? 'Saving...' : editingId ? 'Save Changes' : 'Add Product'}
                        </Button>
                        {editingId && (
                            <Button type="button" variant="secondary" onClick={cancelEdit}>
                                Cancel
                            </Button>
                        )}
                    </div>
                </form>

                {/* Product list */}
                {loading ? (
                    <p className="font-sans text-charcoal-text">Loading products...</p>
                ) : products.length === 0 ? (
                    <p className="font-sans text-charcoal-text/60">No products yet — add your first one above.</p>
                ) : (
                    <div className="flex flex-col gap-3">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="flex justify-between items-center border border-charcoal-text/10 p-4"
                            >
                                <div>
                                    <p className="font-serif text-charcoal-text">{product.name}</p>
                                    <p className="font-sans text-sm text-charcoal-text/60">
                                        ₦{(product.price / 100).toLocaleString()} · {product.category} ·{' '}
                                        {product.stockStatus}
                                    </p>
                                </div>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => startEdit(product)}
                                        className="font-sans text-sm text-charcoal-text hover:text-burgundy transition-colors"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(product.id)}
                                        className="font-sans text-sm text-charcoal-text/50 hover:text-burgundy transition-colors"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    )
}