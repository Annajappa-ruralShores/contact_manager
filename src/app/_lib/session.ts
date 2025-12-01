//set cookie

import { cookies } from "next/headers"
import { User } from "../_types/users"

export const setCookie = async (user: User) => {
    (await cookies()).set("session", JSON.stringify(user), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 7
    })
}

//get cookie

export const getCookie = async (): Promise<User | null> => {
    const response = (await cookies()).get("session")?.value;
    if (!response) return null;
    const user = JSON.parse(response) as User;
    return user;
}

//remove cookie

export const removeCookie = async () => {
    (await cookies()).delete("session");
}
