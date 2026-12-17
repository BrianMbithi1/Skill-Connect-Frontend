// Every file in handlers/ adds its own fake endpoints.
const modules = import.meta.glob('./handlers/*.js', { eager: true })

export const handlers = Object.values(modules).flatMap((m) => m.handlers ?? [])
