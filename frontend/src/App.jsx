import { useState, useEffect } from 'react'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import QRCodeDisplay from './pages/QRCode.jsx'

function App() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])
  return (
    <>
      {hash === '#login' && <Login />}
      {hash === '#register' && <Register />}
      {hash === '#qrcode' && <QRCodeDisplay secret_string={'otpauth://totp/totp@compsecmfa.com?secret=I65VU7K5ZQL7WB4E'} />}
    </>
  )
}

export default App
export const API_BASE_URL = 'http://localhost:3000/api'