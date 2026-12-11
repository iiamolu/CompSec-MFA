// Allows a component to store and update information (keep track of what the user types into the username and password fields)
import { useState } from "react";
import { API_BASE_URL } from "../lib/api";

function Login({ setSecretKey }) {
    // Store user input
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    // Store login error messages
    const [error, setError] = useState("");

    // Track whether a login request is being processed
    const [loading, setLoading] = useState(false);

    // Handle login form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Clear previous error messages
        setError("");

        // Indicate that the login request is being processed
        setLoading(true);

        try {
            // Send login credentials to the backend
            const response = await fetch(`${API_BASE_URL}/api/login`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            const data = await response.json();

            // Handle other unsuccessful backend responses
            if (!response.ok) {
                throw new Error(data.message);
            }

            // Temporarily verify that the secret key was received
            const secret_key = data.secret_key
            if (!secret_key){
                window.location.hash = '#validate'
            } else {
                console.log("Secret key received:", (secret_key));
                setSecretKey(secret_key)
                window.location.hash = '#qrcode'
            }
        } catch (err) {
            // Display error in developer console
            console.error("Login error:", err.message);

            // Display error to the user
            setError(err.message);
        } finally {
        // Reset loading state after request completes
        setLoading(false);
        }
    };
    

    // Display
    return(
        // Center
        <main className="min-h-screen flex flex-col items-center justify-center gap-4 px-4 bg-sky-50">
            {/* Card around login form */}
            <div className="bg-white rounded-xl shadow-md p-8 w-full max-w-md">

            {/* Centering only the heading and paragraph */}
            <div className="text-center mb-6">
            <h1 className="text-4xl font-semibold text-slate-700">
                Welcome Back
            </h1>

            <p>Sign in to your account</p>
            </div>

            {/* Flex column so that username and password aren't next to eachother; limit form's width */}
            <form 
            // Handles form submission
            onSubmit={handleSubmit}
            className="flex flex-col gap-2 w-full max-w-sm"
            >
                <label htmlFor="username">Username</label>
                <input 
                id="username" 
                type="text" 
                name="username"
                // event listener
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="border border-gray-300 rounded-lg p-2 focus:border-sky-400 focus:ring-2 focus:ring-sky-200 focus:outline-none" 
                required
                />


                <label htmlFor="password">Password</label>
                {/* type="password" visually masks on UI */}
                <input 
                id="password" 
                // masks password
                type="password" 
                name="password"
                // event listener
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border border-gray-300 rounded-lg p-2 focus:border-sky-400 focus:ring-2 focus:ring-sky-200 focus:outline-none"
                required
                />
                
                {/* Display error message if an error occurs */}
                {error && (
                    <p role="alert" className="text-red-600 text-sm text-center">
                        {error}
                    </p>
                )}
                {/* Giving the button color */}
                <button 
                type="submit"
                disabled={loading}
                className="bg-sky-300 text-sky-950 font-semibold py-3 px-4 rounded-lg hover:bg-sky-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? "Signing in..." : "Sign In"}
                    </button>
            </form>

            {/* Link to registration page */}
            <p className="text-center mt-4 text-sm text-slate-600">
                Need an account?{" "}
                <a
                    href="#register"
                    className="text-sky-600 font-semibold hover:underline"
                >
                    Create one
                </a>
            </p>

            </div>
        </main>
    );
}

// Allows App.jsx to use page
export default Login;