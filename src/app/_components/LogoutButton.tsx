import React from 'react'
import { LogoutAction } from '../actions/auth'

const LogoutButton = () => {
    return (
        <form action={LogoutAction}>
            <button className="rounded-md border border-gray-300 bg-white px-4 py-2 text-medium font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 cursor-pointer">
                Logout
            </button>
        </form>
    )
}

export default LogoutButton