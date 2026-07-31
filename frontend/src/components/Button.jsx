export default function Button({ children, variant = 'primary', ...props }) {
  const base = 'px-6 py-3 font-sans text-sm tracking-wide uppercase transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed'
  const variants = {
    primary: 'bg-burgundy text-ivory hover:bg-burgundy-dark',
    secondary: 'bg-transparent text-burgundy border border-burgundy hover:bg-burgundy hover:text-ivory',
  }

  return (
    <button className={`${base} ${variants[variant]}`} {...props}>
      {children}
    </button>
  )
}