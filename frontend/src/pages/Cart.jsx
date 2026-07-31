import { Link } from 'react-router-dom'
import useCartStore from '../store/cartStore'
import Button from '../components/Button'

export default function Cart() {
  const items = useCartStore((state) => state.items)
  const updateQty = useCartStore((state) => state.updateQty)
  const removeItem = useCartStore((state) => state.removeItem)
  const getSubtotal = useCartStore((state) => state.getSubtotal)

  const subtotal = getSubtotal()

  if (items.length === 0) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center gap-6 bg-ivory">
        <p className="font-serif text-2xl text-charcoal-text">Your cart is empty</p>
        <Link to="/shop">
          <Button variant="primary">Continue Shopping</Button>
        </Link>
      </main>
    )
  }

  return (
    <main className="flex-1 bg-ivory px-8 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-serif text-4xl text-charcoal-text mb-12">Your Cart</h1>

        <div className="flex flex-col gap-6">
          {items.map((item) => (
            <div
              key={`${item.productId}-${item.size}`}
              className="flex gap-6 pb-6 border-b border-charcoal-text/10"
            >
              <div className="w-24 h-32 bg-sand overflow-hidden flex-shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-lg text-charcoal-text">{item.name}</h3>
                  <p className="font-sans text-sm text-charcoal-text/60 mt-1">
                    Size: {item.size}
                  </p>
                  <p className="font-sans text-sm text-charcoal-text/60">
                    ₦{(item.price / 100).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-charcoal-text/20">
                    <button
                      onClick={() => updateQty(item.productId, item.size, Math.max(1, item.qty - 1))}
                      className="px-3 py-1 font-sans text-charcoal-text hover:bg-sand transition-colors"
                    >
                      −
                    </button>
                    <span className="px-4 font-sans text-charcoal-text">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.productId, item.size, item.qty + 1)}
                      className="px-3 py-1 font-sans text-charcoal-text hover:bg-sand transition-colors"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.productId, item.size)}
                    className="font-sans text-sm text-charcoal-text/50 hover:text-burgundy transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className="font-sans text-charcoal-text">
                ₦{((item.price * item.qty) / 100).toLocaleString()}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-end gap-4">
          <div className="flex justify-between w-full max-w-xs font-sans text-lg text-charcoal-text">
            <span>Subtotal</span>
            <span>₦{(subtotal / 100).toLocaleString()}</span>
          </div>
          <p className="font-sans text-sm text-charcoal-text/60">
            Shipping calculated at checkout
          </p>
          <Link to="/checkout">
            <Button variant="primary">Proceed to Checkout</Button>
          </Link>
        </div>
      </div>
    </main>
  )
}