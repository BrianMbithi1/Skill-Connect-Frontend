import { GoogleLogin } from '@react-oauth/google'
import { GOOGLE_CLIENT_ID } from '../../lib/config'

export default function GoogleButton({ onCredential, onError }) {
  if (!GOOGLE_CLIENT_ID) return null
  return (
    <div className="flex justify-center">
      <GoogleLogin
        shape="rectangular"
        theme="outline"
        text="continue_with"
        onSuccess={(res) => onCredential(res.credential)}
        onError={() => onError(new Error("Google sign-in didn't finish. Please try again."))}
      />
    </div>
  )
}