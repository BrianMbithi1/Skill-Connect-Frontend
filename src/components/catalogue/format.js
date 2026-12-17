export function formatPrice(price, unit = 'fixed') {
  return `KES ${Number(price).toLocaleString('en-KE')}${unit === 'hourly' ? ' / hr' : ''}`
}

export function initials(name = '') {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('')
}
