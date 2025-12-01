import axios from "axios"
import { User } from "../_types/users"
import { redirect } from "next/navigation"
let userUrl = "http://localhost:3001"
export const LoginAction = async (formData: FormData) => {
    try {
        const user = await axios.get(`${userUrl}/users?email=${formData.get("email")}&password=${formData.get("password")}`)
        const newUser: User = user.data[0]
        console.log(newUser)
    } catch (error) {
        throw new Error("Login failed")
    }
}

export const LogoutAction = () => {
    redirect("/login")
}

