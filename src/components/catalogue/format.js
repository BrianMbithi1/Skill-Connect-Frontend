// ISSUE F7 · Home and browse services · OWNER Brian
// formatPrice(1500)            → "KES 1,500"
// formatPrice(800, 'hourly')   → "KES 800 / hr"
export function formatPrice(price, unit = 'fixed') {
  return `KES ${Number(price).toLocaleString('en-KE')}${unit === 'hourly' ? ' / hr' : ''}`
}

export function initials(name = '') {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('')
}
