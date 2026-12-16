import { http, HttpResponse } from 'msw'
import { fail, needLogin, url } from '../util'
import { meOut } from './auth'

export const handlers = [
  http.patch(url('/users/me'), async ({ request }) => {
    const [user, error] = needLogin(request)
    if (error) return error
    const changes = await request.json()
    if (changes.phone && !/^[0-9+ ()-]{7,30}$/.test(changes.phone)) return fail(422, 'Enter a valid phone number')
    Object.assign(user, changes)
    return HttpResponse.json(meOut(user))
  }),
]