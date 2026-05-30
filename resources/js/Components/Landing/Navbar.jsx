import React from 'react';
import { Link } from '@inertiajs/react';

export default function Navbar({ auth }) {
    return (
        <nav className="flex justify-between items-center p-6 bg-white shadow-sm fixed w-full top-0 z-50">
            <div className="text-2xl font-extrabold text-blue-700 tracking-tight">SeminarApp</div>
            <div>
                {auth?.user ? (
                    <Link href={route('dashboard')} className="text-gray-700 hover:text-blue-600 font-medium">
                        Dashboard
                    </Link>
                ) : (
                    <div className="space-x-4">
                        <Link href={route('login')} className="text-gray-700 hover:text-blue-600 font-medium">
                            Log in
                        </Link>
                        <Link href={route('register')} className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition">
                            Register
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}