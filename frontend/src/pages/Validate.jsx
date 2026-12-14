import { useState } from 'react'
import { API_BASE_URL } from '../lib/api'

export default function Validate() {
    const [code, setCode] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    function handleBack() {
        window.location.href = '#login'
    }

    async function handleContinue() {
        setError('')

        if (!/^\d{6}$/.test(code)) {
            setError('Enter a valid 6-digit code.')
            return
        }

        setLoading(true)

        try {
            const response = await fetch(`${API_BASE_URL}/api/auth`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ code })
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message)
            }
            window.location.hash = '#success'
        } catch(err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="bg-sky-50 w-screen h-screen flex items-center justify-center">
            <div className="w-md h-md rounded-lg shadow-lg py-1 bg-white">
                <div className="text-lg font-bold pl-6 py-3">
                    <p>Enter your 6-digit code</p>
                </div>
                <div className="px-6 py-4 bg-sky-50">
                    <label htmlFor="auth-code" className="sr-only">6-digit authentication code</label>
                    <input
                        id="auth-code"
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={6}
                        value={code}
                        onChange={(event) => setCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
                        className="w-full border rounded-lg px-4 py-3 text-center text-xl tracking-widest focus:border-sky-400 focus:ring-2 focus:ring-sky-200 focus:outline-none"
                        placeholder="000000"
                    />
                    {error && <p role="alert" className="text-red-600 text-sm mt-2">{error}</p>}
                </div>
                <div className="flex justify-between px-6 py-2">
                    <button onClick={handleBack} className="border rounded-full px-5 py-2 hover:bg-gray-200 cursor-pointer">Back</button>
                    <button
                        onClick={handleContinue}
                        disabled={loading}
                        className="rounded-full px-5 py-2 bg-sky-400 hover:bg-sky-600 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Validating...' : 'Continue'}
                    </button>
                </div>
            </div>
        </main>
    )
}
