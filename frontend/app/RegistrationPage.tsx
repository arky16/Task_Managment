"use client"
import {useState} from "react";
import {useRouter} from "next/navigation";
import Link from "next/link";

export default function RegisterPage(){
    const router = useRouter();

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange (e: React.ChangeEvent<HTMLInputElement>){
        setForm({...form, [e.target.name]: e.target.value});
    }

    async function handleRegister(){
        setError("");

        if(!form.username || !form.email || !form.password){
            setError("All fields are required");
            return;
        }

        if(form.password !== form.confirmPassword){
            setError("Passwords do not match");
            return;
        }

        if (form.password.length < 6){
            setError("Password must be at least 6 characters");
            return;
        }
        setLoading(true);

        try {

            const res = await fetch("http://localhost:8081/auth/register", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    username: form.username,
                    email: form.email,
                    password: form.password,
                }),
            });

            if (!res.ok){
                const msg = await res.text();
                setError(msg || "Registration failed");
                return;
            }

            router.push("/auth/login")
        }catch (err){
            setError("Something went wrong. Try again");
        }finally{
            setLoading(false)
        }
    }

    // @ts-ignore
    return(
      <div className="container">
          <h1>Create Account</h1>

          <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          />

          <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          />

          <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          />

          <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          />
          <button onClick={handleRegister} disabled={loading}>
              {loading? "Creating account...": "Register"}
          </button>

          <p>
              Already have an account? <Link href={"/LoginPage"}>Login</Link>
          </p>
      </div>
    );
}