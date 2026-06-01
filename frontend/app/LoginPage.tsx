"use client"
import {useState} from "react";
import {useRouter} from "next/navigation";
import {Router} from "next/router";
import Link from "next/link";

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
            const response = await fetch(
                "http://localhost/auth/login", {
                    method: "POST",
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify({username, password}),
                });
            if(response.ok){
                setError("Invalid username or password");
                return;
            }
            const data = await response.json();

            router.push("/main");

            localStorage.setItem("token", data.token);
        } catch (e){
            setError("Something went wrong. Try again")
        }finally {
            setLoading(false);
        }
    }
    return(
        <div className={"container"}>
            <h1>Login</h1>

            <input
            type="username"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            />

            <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={handleLogin} disabled={loading}>
                {loading ? "Logging in..." : "Login" }
            </button>

            <p>
                Don't have an account? <Link href={"/RegistrationPage"}>Register</Link>
            </p>

        </div>
    )
}
