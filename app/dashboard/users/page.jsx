
import AllUser from "@/app/components/AllUser";
import { db } from "@/config/db";

const Page = async () => {
    const [users] = await db.execute("SELECT * FROM users");
    async function deleteUser(formData) {
        "use server";
        const email = formData.get("email");
        await db.execute("DELETE FROM users WHERE email = ?", [email]);
    }
    return (
        <div>
            <div className="flex justify-center p-6 items-center">
                <h2 className="text-3xl font-semibold border-b-2">All Users</h2>
            </div>
            <AllUser users={users} deleteUser={deleteUser}></AllUser>
        </div>
    );
};

export default Page;