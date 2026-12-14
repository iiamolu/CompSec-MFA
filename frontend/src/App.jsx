import { useState, useEffect } from 'react'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import QRCodeDisplay from './pages/QRCode.jsx'
import Validate from './pages/Validate.jsx'
import LoginSuccess from './pages/LoginSuccess.jsx'

function App() {
  const [hash, setHash] = useState(window.location.hash)
  const [secretKey, setSecretKey] = useState()

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])
  return (
    <>
      {hash === '#login' && <Login setSecretKey={setSecretKey}/>}
      {hash === '#register' && <Register />}
      {hash === '#qrcode' && <QRCodeDisplay secretKey={secretKey} setSecretKey={setSecretKey} />}
      {hash === '#validate' && <Validate />}
            {hash === '#success' && <LoginSuccess />}
    </>
  )
}

export default App