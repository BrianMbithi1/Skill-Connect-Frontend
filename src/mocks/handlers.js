// ISSUE F3 · Fake API for testing · OWNER Rodha
// Collects every fake endpoint from src/mocks/handlers/*.js. To add yours,
// create a file there that exports `handlers = [ http.get(...), ... ]`.
const modules = import.meta.glob('./handlers/*.js', { eager: true })

export const handlers = Object.values(modules).flatMap((m) => m.handlers ?? [])
