import {eq} from "drizzle-orm"
import {db} from "./db/index"
import { usersTable } from "./db/schema/users";

const main= async()=>{
    const allUsers= await db.select().from(usersTable)
    console.log(allUsers)

    const [selectedUser]= await db.select().from(usersTable).where(eq(usersTable.email, "jamal@gmail.com"))
    console.log(selectedUser)

    await db.$client.end()

}

main()