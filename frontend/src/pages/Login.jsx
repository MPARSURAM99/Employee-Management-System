
import { useState } from "react";
import axios from "axios";


const API_URL = import.meta.env.VITE_API_URL;
function Login({ onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await axios.post(
                `${API_URL}/api/auth/login`,
                {
                    email,
                    password
                }
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            onLogin(response.data.user);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Login failed"
            );
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">

                <h2>Employee Management System</h2>
                <p>Admin Login</p>

                <form onSubmit={handleLogin}>

                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        required
                    />

                    <button type="submit">
                        Login
                    </button>

                </form>

                {error && (
                    <p className="error">{error}</p>
                )}

            </div>
        </div>
    );
}

export default Login;
