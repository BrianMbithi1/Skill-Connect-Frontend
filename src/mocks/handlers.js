import { handlers as authHandlers } from './handlers/auth'
import { handlers as accountHandlers } from './handlers/account'
import { handlers as adminHandlers } from './handlers/admin'
import { handlers as bookingsHandlers } from './handlers/bookings'
import { handlers as catalogueHandlers } from './handlers/catalogue'
import { handlers as myServicesHandlers } from './handlers/myServices'
import { handlers as reviewsHandlers } from './handlers/reviews'
import { handlers as favouritesHandlers } from './handlers/favourites'

export const handlers = [
  ...authHandlers,
  ...accountHandlers,
  ...adminHandlers,
  ...bookingsHandlers,
  ...catalogueHandlers,
  ...myServicesHandlers,
  ...reviewsHandlers,
  ...favouritesHandlers,
]
