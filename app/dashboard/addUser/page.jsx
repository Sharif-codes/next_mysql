import AddUser from "@/app/components/AddUser";
import { db } from "@/config/db";

const Page = async () => {
    const [users] = await db.execute("SELECT * FROM users");

    async function addUser(formData) {
        "use server";
        const name = formData.get("name");
        const email = formData.get("email");
        const gender = formData.get("gender");
        const date_of_birth = formData.get("date_of_birth");

        await db.execute(
            "INSERT INTO users (name, email, gender, date_of_birth) VALUES (?, ?, ?, ?)",
            [name, email, gender, date_of_birth]
        );
    }

    return (
        <div>
            <AddUser addUser={addUser} />
            <p>Total User: {users.length}</p>
        </div>
    );
};

export default Page;
