'use client'
import { useTransition } from "react";
import toast from "react-hot-toast";


const DeleteUser = ({user,deleteUser}) => {
    const [isPending, startTransition] = useTransition();

    const handleDelete = (formData) => {
        startTransition(async () => {
            await deleteUser(formData); // ✅ call server action
             location.reload()
            toast.success("User deleted!"); // ✅ show toast on client
           
        });
    };
    return (
     
            <form action={handleDelete}>
                            <input type="hidden" name="email" value={user?.email} />
                            <button
                                disabled={isPending}
                                type="submit"
                                className="bg-red-500 px-3 py-1 rounded mt-4"
                            >
                                Delete
                            </button>
                        </form>
        
    );
};

export default DeleteUser;