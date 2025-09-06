'use client'
import React, { useTransition } from 'react';
import toast from 'react-hot-toast';

const AllUser = ({ users, deleteUser }) => {
    const [isPending, startTransition] = useTransition();

    const handleDelete = (formData) => {
        startTransition(async () => {
            await deleteUser(formData); // ✅ call server action
             location.reload()
            toast.success("User deleted!"); // ✅ show toast on client
           
        });
    };

    return (
        <table className="w-full text-center" >
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Gender</th>
                    <th>Date of Birth</th>
                    <th>Created at</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {users?.map(user => (<tr key={user?.id} >
                    <td>{user?.name}</td>
                    <td >{user?.email}</td>
                    <td>{user?.gender}</td>
                    <td>{new Date(user?.date_of_birth).toLocaleDateString()}</td>
                    <td>{new Date(user?.created_at).toLocaleString()}</td>
                    <td>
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
                    </td>
                </tr>)
                )}
            </tbody>

        </table>
    );
};

export default AllUser;