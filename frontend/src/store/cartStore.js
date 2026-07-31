import { create } from 'zustand'

const useCartStore = create((set, get) => ({
  items: [],

  addItem: (product, size, qty = 1) => {
    const items = get().items
    const existing = items.find(
      (item) => item.productId === product.id && item.size === size
    )

    if (existing) {
      set({
        items: items.map((item) =>
          item.productId === product.id && item.size === size
            ? { ...item, qty: item.qty + qty }
            : item
        ),
      })
    } else {
      set({
        items: [
          ...items,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            size,
            qty,
          },
        ],
      })
    }
  },

  removeItem: (productId, size) => {
    set({
      items: get().items.filter(
        (item) => !(item.productId === productId && item.size === size)
      ),
    })
  },

  updateQty: (productId, size, qty) => {
    set({
      items: get().items.map((item) =>
        item.productId === productId && item.size === size
          ? { ...item, qty }
          : item
      ),
    })
  },

  clearCart: () => set({ items: [] }),

  getItemCount: () => {
    return get().items.reduce((sum, item) => sum + item.qty, 0)
  },

  getSubtotal: () => {
    return get().items.reduce((sum, item) => sum + item.price * item.qty, 0)
  },
}))

export default useCartStore