
import DeleteUser from './DeleteUser';

const AllUser = ({ users, deleteUser }) => {
    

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
                    <td className='flex gap-2 justify-center'>
                        <DeleteUser user={user} deleteUser={deleteUser}></DeleteUser>
                        <button className="bg-green-500 px-3 py-1 rounded mt-4">update</button>
                    </td>
                </tr>)
                )}
            </tbody>

        </table>
    );
};

export default AllUser;