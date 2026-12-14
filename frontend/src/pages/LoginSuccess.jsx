export default function LoginSuccess() {
    function handleBackToLogin() {
        window.location.href = '#login'
    }

    return (
        <main className="bg-sky-50 w-screen h-screen flex items-center justify-center">
            <div className="w-md rounded-lg shadow-lg py-1 bg-white text-center">
                <div className="px-6 py-8">
                    <div
                        className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600"
                        aria-hidden="true"
                    >
                        ✓
                    </div>
                    <h1 className="text-lg font-bold">Login successful</h1>
                    <p role="status" className="text-gray-600 mt-2">You are now signed in.</p>
                </div>
                <div className="flex justify-center px-6 pb-4">
                    <button
                        onClick={handleBackToLogin}
                        className="border rounded-full px-5 py-2 hover:bg-gray-200 cursor-pointer"
                    >
                        Back to login
                    </button>
                </div>
            </div>
        </main>
    )
}