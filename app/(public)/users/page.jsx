import { db } from "@/config/db";

const users = async () => {
    const [users]= await db.execute("select * from users")
    console.log(users);
    return (
        <div>
            user {users.length}
        </div>
    );
};

export default users;