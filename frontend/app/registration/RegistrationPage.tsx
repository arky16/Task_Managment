"use client"
import {useState} from "react";
import {useRouter} from "next/navigation";
import Link from "next/link";
import api from "@/lib/api";
import {makeGetServerInsertedHTML} from "next/dist/server/app-render/make-get-server-inserted-html";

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
            const res = await api.post("/auth/register", {
                username: form.username,
                email: form.email,
                password: form.password,
                confirmPassword: form.confirmPassword,
            });

            if (res.data.token){
                localStorage.setItem("token", res.data.accessToken);
            }

            router.push("/login")

        }catch (err){
            setError("Something went wrong. Try again");
        }finally{
            setLoading(false)
        }
    }

    const fields =[
        {label: "Username", name: "username", type: "text", placeholder: "username"},
        {label: "Email", name: "email", type: "email", placeholder: "you@gmail.com"},
        {label: "Password", name: "password", type: "password", placeholder: "••••••••"},
        {label: "Confirm password", name: "confirmPassword", type: "password", placeholder: "••••••••"},
    ];

    return(
        <main className="page flex items-center justify-center">
            <div className="container-sm">
                <div className="auth-card">

                    <div className="text-center mb-8">
                        <span className="auth-logo">T</span>
                        <h1>Create Account</h1>
                        <p className="auth-subtitle">Start managing your tasks</p>
                    </div>

                    <div className="flex flex-col gap-4">
                        {fields.map((f) =>(
                            <div key={f.name}>
                                <label className="form-label">{f.label}</label>
                                <input
                                    type={f.type}
                                    name={f.name}
                                    placeholder={f.placeholder}
                                    value={form[f.name as keyof typeof form]}
                                    onChange={handleChange}
                                />
                            </div>
                        ))}

                        {error && <p className="error-msg">{error}</p>}

                        <button onClick={handleRegister} disabled={loading} className="btn-primary">
                            {loading ? "Creating account...": "Create account"}
                        </button>
                    </div>

                    <p className="text-sm text-center text-primary-400 mt-6">
                        Already have an account?{" "}
                        <Link href={"/login"} className="text-primary-700 font-medium hover: underline">
                            Sing in
                        </Link>
                    </p>

                </div>
            </div>
        </main>
    );
}