"use client";


import { useAuth } from "@/app/context/AuthContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function SignUpPage() {
    const {createUser,setLoading} = useAuth()
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignUp = async () => {
        try {
            await createUser(email, password);
            setLoading(false)
            toast.success("Registered successfully!")
            router.push("/login");

        } catch (err) {
         
            toast.error(err.message)
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen gap-4">
            <h1 className="text-xl font-bold">Signup</h1>
            <input
                className="border p-2 rounded w-64"
                type="email"
                required
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                className="border p-2 rounded w-64"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button
                onClick={handleSignUp}
                className="bg-blue-600 text-white px-4 py-2 rounded"
            >
                Signup
            </button>
           
        </div>
    );
}
