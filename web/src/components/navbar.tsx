import Link from 'next/link'
import { createClient } from '@/utils/supabase/server'
import { signout } from '@/app/(auth)/actions'

export default async function Navbar() {
    const supabase = await createClient()

    const {
        data: { user },
    } = await supabase.auth.getUser()

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all duration-300">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-20 justify-between items-center">
                    <div className="flex items-center gap-12">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" /></svg>
                            </div>
                            <span className="text-xl font-bold text-gray-900 tracking-tight">Berana</span>
                        </Link>

                        <div className="hidden md:flex items-center gap-8">
                            <Link href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">Features</Link>
                            <Link href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">Community</Link>
                            <Link href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">About</Link>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {user ? (
                            <div className="flex items-center gap-4">
                                <Link
                                    href="/dashboard"
                                    className="hidden sm:inline-flex items-center justify-center text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors"
                                >
                                    Dashboard
                                </Link>
                                <form action={signout}>
                                    <button
                                        type="submit"
                                        className="rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-semibold text-gray-900 hover:bg-gray-200 transition-colors"
                                    >
                                        Sign Out
                                    </button>
                                </form>
                            </div>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="hidden sm:inline-flex text-sm font-semibold text-gray-700 hover:text-indigo-600 transition-colors"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href="/signup"
                                    className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all"
                                >
                                    Sign up
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}
