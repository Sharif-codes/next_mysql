"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import toast from "react-hot-toast";

export default function AddUser({ addUser }) {
    const router = useRouter();

    const [isPending, startTransition] = useTransition();

    const handleSubmit = (formData) => {
        startTransition(async () => {
            try {
                await addUser(formData);
                toast.success(`${formData.get("name")} added successfully!`);
                router.push('/dashboard/users');
            } catch (error) {
                toast.error("Failed to add user");
            }
        });
    };

    return (
        <div className="w-full h-[calc(100vh-50px)] flex flex-col justify-center items-center">
            <h2 className=" justify-center items-center mb-4 font-semibold text-2xl">
                Add User
            </h2>
            <form action={handleSubmit} className="flex flex-col gap-2 w-1/3">
                <input name="name" placeholder="Name" required className="border p-1 rounded-md" />
                <input name="email" type="email" placeholder="Email" required className="border p-1 rounded-md" />
                <input name="gender" placeholder="Gender" required className="border p-1 rounded-md" />
                <input name="date_of_birth" type="date" required className="border p-1 rounded-md" />
                <button
                    type="submit"
                    className="bg-green-600 text-white p-2 rounded"
                    disabled={isPending}>
                    Add User
                </button>
            </form>
        </div>

    );
}
