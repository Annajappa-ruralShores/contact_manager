'use client'
import Link from 'next/link';
import React from 'react'
import LogoutButton from './LogoutButton';
import register from "./Register";
import login from "./Login";

const Navbar = () => {
    let session = true; // Placeholder for session logic
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
                <div className="flex items-center">
                    <Link href="/" className="text-xl font-bold tracking-tight text-gray-900 hover:text-gray-700 transition-colors">
                        Contact Manager
                    </Link>
                </div>
                <div className="flex items-center gap-4">
                    {session ? (
                        <div className="flex items-center gap-4">
                            <Link
                                href="/contact"
                                className="text-medium font-medium text-black hover:underline hover:text-gray-700 transition-colors"
                            >
                                Contacts
                            </Link>
                            <LogoutButton />
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link
                                href="/login"
                                className="text-medium font-medium text-black hover:underline hover:text-gray-700 transition-colors"
                            >
                                Login
                            </Link>
                            <Link
                                href="/register"
                                className="text-medium font-medium text-black hover:underline hover:text-gray-700 transition-colors"
                            >
                                Register
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    )
}

export default Navbar