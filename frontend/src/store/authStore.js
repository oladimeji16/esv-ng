import { create } from 'zustand'

const useAuthStore = create((set) => ({
  token: localStorage.getItem('esv_token') || null,
  user: JSON.parse(localStorage.getItem('esv_user')) || null,

  login: (token, user) => {
    localStorage.setItem('esv_token', token)
    localStorage.setItem('esv_user', JSON.stringify(user))
    set({ token, user })
  },

  logout: () => {
    localStorage.removeItem('esv_token')
    localStorage.removeItem('esv_user')
    set({ token: null, user: null })
  },
}))

export default useAuthStore