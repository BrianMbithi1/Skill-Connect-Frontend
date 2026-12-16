// ─────────────────────────────────────────────────────────────────────────────
// ISSUE F3 · Fake API for testing · OWNER Rodha
// The fake database behind the fake API. It matches the backend's demo data.
// Log in as anyone with password "password123", or in tests: renderApp(path, { as: id })
//
//   1 Brian Mbithi  — customer (has bookings and a saved provider)
//   2 Juma Mwangi   — provider: Juma Plumbing Works      (profile 1)
//   3 Peter Otieno  — provider: Otieno Auto Rescue       (profile 2)
//   4 Grace Wanjiku — provider: Wanjiku Electricals      (profile 3)
//   5 John Kamau    — provider: Kamau Motors, NOT approved yet (profile 4)
//   6 Stephen Admin — admin
//   7 Amina Kariuki — customer
//   8 Joy Achieng   — customer with nothing yet (good for "become a provider")
// ─────────────────────────────────────────────────────────────────────────────
const t = (day, hour) => `2026-12-${String(day).padStart(2, '0')}T${String(hour).padStart(2, '0')}:00:00Z`
const person = (id, full_name, email, role, extra = {}) => ({
  id, full_name, email, role, phone: null, avatar_url: null, auth_provider: 'local', password: 'password123', created_at: t(1, 9), ...extra,
})

const seed = () => ({
  users: [
    person(1, 'Brian Mbithi', 'brian@example.com', 'customer', { phone: '+254 712 345 678' }),
    person(2, 'Juma Mwangi', 'juma@example.com', 'provider'),
    person(3, 'Peter Otieno', 'otieno@example.com', 'provider'),
    person(4, 'Grace Wanjiku', 'wanjiku@example.com', 'provider'),
    person(5, 'John Kamau', 'kamau@example.com', 'provider'),
    person(6, 'Stephen Admin', 'admin@example.com', 'admin'),
    person(7, 'Amina Kariuki', 'amina@example.com', 'customer', { phone: '+254 700 111 222' }),
    person(8, 'Joy Achieng', 'joy@example.com', 'customer'),
  ],
  categories: [
    { id: 1, name: 'Mechanic', slug: 'mechanic', icon: 'tyre' },
    { id: 2, name: 'Plumbing', slug: 'plumbing', icon: 'pipe' },
    { id: 3, name: 'Electrical', slug: 'electrical', icon: 'plug' },
  ],
  providers: [
    { id: 1, user_id: 2, business_name: 'Juma Plumbing Works', town: 'Westlands', years_experience: 8, bio: 'Licensed plumber serving Westlands and Parklands. Same-day call-outs.', is_verified: true, is_available: true, rating_avg: 4.5, rating_count: 2, created_at: t(1, 9) },
    { id: 2, user_id: 3, business_name: 'Otieno Auto Rescue', town: 'Thika Road', years_experience: 11, bio: '24/7 roadside help across Nairobi: batteries, tyres, towing.', is_verified: true, is_available: true, rating_avg: 4.6, rating_count: 41, created_at: t(1, 9) },
    { id: 3, user_id: 4, business_name: 'Wanjiku Electricals', town: 'Kilimani', years_experience: 6, bio: 'Certified electrician for homes and small shops.', is_verified: true, is_available: true, rating_avg: 4.7, rating_count: 28, created_at: t(1, 9) },
    { id: 4, user_id: 5, business_name: 'Kamau Motors', town: 'Embakasi', years_experience: 5, bio: null, is_verified: false, is_available: true, rating_avg: 0, rating_count: 0, created_at: t(14, 9) },
  ],
  services: [
    { id: 1, provider_id: 1, category_id: 2, name: 'Unclog drain or toilet', description: 'Blocked sinks, showers and toilets.', price: 1500, price_unit: 'fixed', is_active: true, created_at: t(1, 9) },
    { id: 2, provider_id: 1, category_id: 2, name: 'Water heater repair', description: 'Electric and gas water heaters.', price: 800, price_unit: 'hourly', is_active: true, created_at: t(2, 9) },
    { id: 3, provider_id: 1, category_id: 2, name: 'Pipe installation', description: null, price: 3000, price_unit: 'fixed', is_active: false, created_at: t(3, 9) },
    { id: 4, provider_id: 2, category_id: 1, name: 'Jump start', description: 'Flat battery? We come to you.', price: 1000, price_unit: 'fixed', is_active: true, created_at: t(4, 9) },
    { id: 5, provider_id: 2, category_id: 1, name: 'Flat tyre change', description: 'Spare fitted or puncture repaired.', price: 800, price_unit: 'fixed', is_active: true, created_at: t(5, 9) },
    { id: 6, provider_id: 2, category_id: 1, name: 'Towing within Nairobi', description: null, price: 6000, price_unit: 'fixed', is_active: true, created_at: t(6, 9) },
    { id: 7, provider_id: 3, category_id: 3, name: 'Power outage / tripping breaker', description: 'Find and fix the fault.', price: 1500, price_unit: 'fixed', is_active: true, created_at: t(7, 9) },
    { id: 8, provider_id: 3, category_id: 3, name: 'Socket and light installation', description: null, price: 700, price_unit: 'hourly', is_active: true, created_at: t(8, 9) },
    { id: 9, provider_id: 4, category_id: 1, name: 'Engine diagnostics', description: null, price: 2500, price_unit: 'fixed', is_active: true, created_at: t(14, 9) },
  ],
  bookings: [
    { id: 1, customer_id: 1, service_id: 1, provider_id: 1, status: 'pending', urgency: 'today', scheduled_for: null, address: 'Othaya Rd, Kileleshwa', notes: 'Kitchen sink is completely blocked', price_at_booking: 1500, created_at: t(15, 8) },
    { id: 2, customer_id: 1, service_id: 4, provider_id: 2, status: 'accepted', urgency: 'emergency', scheduled_for: null, address: 'Waiyaki Way, near ABC Place', notes: 'Car will not start', price_at_booking: 1000, created_at: t(15, 7) },
    { id: 3, customer_id: 1, service_id: 8, provider_id: 3, status: 'completed', urgency: 'scheduled', scheduled_for: t(12, 10), address: 'Othaya Rd, Kileleshwa', notes: null, price_at_booking: 700, created_at: t(10, 9) },
    { id: 4, customer_id: 1, service_id: 1, provider_id: 1, status: 'completed', urgency: 'today', scheduled_for: null, address: 'Othaya Rd, Kileleshwa', notes: null, price_at_booking: 1500, created_at: t(5, 9) },
    { id: 5, customer_id: 7, service_id: 2, provider_id: 1, status: 'pending', urgency: 'emergency', scheduled_for: null, address: 'Lavington Green', notes: 'No hot water at all', price_at_booking: 800, created_at: t(15, 9) },
    { id: 6, customer_id: 7, service_id: 1, provider_id: 1, status: 'completed', urgency: 'today', scheduled_for: null, address: 'Lavington Green', notes: null, price_at_booking: 1500, created_at: t(3, 9) },
  ],
  reviews: [
    { id: 1, booking_id: 4, customer_id: 1, provider_id: 1, rating: 5, comment: 'Came within 30 minutes and fixed the sink.', created_at: t(5, 15) },
    { id: 2, booking_id: 6, customer_id: 7, provider_id: 1, rating: 4, comment: 'Good work, a bit late.', created_at: t(3, 15) },
  ],
  favourites: [{ id: 1, user_id: 1, provider_id: 1, service_id: null, created_at: t(6, 9) }],
})

export const db = seed()

/** Put the fake database back to the start (runs after every test). */
export const resetDb = () => Object.assign(db, seed())
