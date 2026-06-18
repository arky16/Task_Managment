"use client"
import {useState} from "react";
import {useRouter} from "next/navigation";
import {Router} from "next/router";
import Link from "next/link";
import api from "@/lib/api";

export default function LoginPage(){


    const [username, setUsername] = useState<string>("");
    const router = useRouter();
    const [password, setPassword] = useState<string>("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState<boolean>();

    async function handleLogin(){
        setLoading(true);
        setError("");

        try{
            const response = await api.post("/auth/login", {
                username,
                password,
            });

            console.log("Login response: ", response.data);

            router.push("/dashboard");

            localStorage.setItem("token", response.data.accessToken);
        } catch (e){
            setError("Something went wrong. Try again")
        }finally {
            setLoading(false);
        }
    }
    return(
        <main className="page flex items-center justify-center">
            <div className="container-sm">
                <div className="auth-card">

                    <div className="text-center mb-8">
                        <span className="auth-logo">T</span>
                        <h1>Welcome back</h1>
                        <p className="auth-subtitle">Sing in to your account</p>
                    </div>

                    <div className="flex flex-col gap-4">

                        <div>
                            <label className="form-label">Username</label>
                            <input
                                type="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Username"
                            />
                        </div>

                        <div>
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                            />
                        </div>

                        {error && <p className="error-msg">{error}</p>}

                        <button onClick={handleLogin} disabled={loading} className="btn-primary">
                            {loading ? "Sining in...": "Sing in"}
                        </button>
                    </div>

                    <p className="text-sm text-center text-primary-400 mt-6">
                        Don't have an account? {" "}
                        <Link href="/registration" className="text-primary-700 font-medium hover:underline">
                            Register
                        </Link>
                    </p>
                </div>
            </div>
        </main>
    )
}
