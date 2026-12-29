'use client'
import { login, register } from '@/api/api'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

type LoginRegisterProps = {
    mode: 'login' | 'register'
}
function LoginRegister({ mode }: LoginRegisterProps) {
    const [fromData, setFromData] = useState({
        username: '',
        email: "",
        password: ""
    })
    const [message, setMessage] = useState('')
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const router = useRouter()
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (mode === 'register') {
            try {
                await register(fromData.username, fromData.email, fromData.password)
                localStorage.setItem('isAuthenticated', 'true')
                setIsAuthenticated(true),
                    setMessage('Register successfull!')
                setFromData({
                    username: '',
                    email: '',
                    password: ''
                })
                router.push('/')

            } catch (error) {
                setMessage('Register failed!')

            }
        } else {

            try {
                const userLogin = await login(fromData.email, fromData.password)
                localStorage.setItem('user', JSON.stringify(userLogin.user))
                localStorage.setItem('token', userLogin.access_token)
                localStorage.setItem('isAuthenticated', 'true')
                setIsAuthenticated(true)
                setMessage('Login successfull!')
                setFromData({
                    username: '',
                    email: '',
                    password: ''
                })
                router.push('/')

            } catch (error) {
                setMessage('Login failed! Check your email or password.')

            }

        }

    }

    const logOut = () => {
        setIsAuthenticated(false)
        localStorage.removeItem('isAuthenticated')
        localStorage.removeItem('user')
        localStorage.removeItem('token')
        router.push('/login')
    }
    return (
        <>
            {mode === 'register' ? (

                <div className="min-h-screen flex items-center justify-center bg-[#0b0b12] px-4 py-8">

                    <div className="w-full max-w-lg bg-[#11111b] border border-[#272737] rounded-2xl shadow-xl p-6 sm:p-8">

                        {/* Header */}
                        <div className="text-center">
                            <h1 className="text-3xl font-bold text-white">
                                Create an account
                            </h1>

                            <p className="mt-2 text-sm text-[#9292a5]">
                                Already have an account?{" "}
                                <Link
                                    href="/login"
                                    className="text-violet-400 font-medium hover:underline"
                                >
                                    Sign in
                                </Link>
                            </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

                            {/* Username */}
                            <div>
                                <label className="block text-sm text-white mb-2">
                                    Username
                                </label>

                                <input
                                    type="text"
                                    value={fromData.username}
                                    onChange={(e) => setFromData({ ...fromData, username: e.target.value })}
                                    placeholder="Enter your username"
                                    required
                                    className="w-full rounded-lg bg-[#191925] border border-[#272737] px-4 py-3 text-white placeholder:text-[#9292a5] outline-none focus:border-violet-500 transition"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm text-white mb-2">
                                    Email address
                                </label>

                                <input
                                    type="email"
                                    value={fromData.email}
                                    onChange={(e) => setFromData({ ...fromData, email: e.target.value })}
                                    placeholder="Enter your email"
                                    required
                                    className="w-full rounded-lg bg-[#191925] border border-[#272737] px-4 py-3 text-white placeholder:text-[#9292a5] outline-none focus:border-violet-500 transition"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-sm text-white mb-2">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    value={fromData.password}
                                    onChange={(e) => setFromData({ ...fromData, password: e.target.value })}
                                    placeholder="Enter your password"
                                    required
                                    minLength={8}
                                    className="w-full rounded-lg bg-[#191925] border border-[#272737] px-4 py-3 text-white placeholder:text-[#9292a5] outline-none focus:border-violet-500 transition"
                                />
                            </div>



                            {/* Message */}
                            {message && (
                                <p className="text-sm text-center text-violet-400">
                                    {message}
                                </p>
                            )}

                            {/* Submit */}
                            <button
                                disabled={!fromData.password}
                                type="submit"
                                className="w-full rounded-lg bg-blue-500 hover:bg-blue-700 disabled:opacity-50 text-white font-medium py-3 transition"
                            >
                                Register
                            </button>

                        </form>

                    </div>
                </div>

            ) : (

                <div className="min-h-screen flex items-center justify-center bg-[#0b0b12] px-4 py-8">

                    <div className="w-full max-w-lg bg-[#11111b] border border-[#272737] rounded-2xl shadow-xl">

                        <div className="p-6 sm:p-8">

                            {/* Header */}
                            <div className="text-center">
                                <h3 className="block text-2xl font-bold text-white">
                                    Sign in
                                </h3>

                                <p className="mt-2 text-sm text-[#9292a5]">
                                    Don't have an account yet?{" "}
                                    <a
                                        href="/register"
                                        className="text-violet-400 decoration-2 hover:underline font-medium"
                                    >
                                        Sign up here
                                    </a>
                                </p>
                            </div>

                            {/* Google Login */}
                            <div className="mt-5">

                                <a
                                    href="#"
                                    className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg bg-[#191925] border border-[#272737] text-white hover:bg-[#222232] transition"
                                >
                                    <svg
                                        className="w-4 h-auto"
                                        width="46"
                                        height="47"
                                        viewBox="0 0 46 47"
                                        fill="none"
                                    >
                                        <path d="M46 24.0287C46 22.09 45.8533 20.68 45.5013 19.2112H23.4694V27.9356H36.4069C36.1429 30.1094 34.7347 33.37 31.5957 35.5731L31.5663 35.8669L38.5191 41.2719L38.9885 41.3306C43.4477 37.2181 46 31.1669 46 24.0287Z" fill="#4285F4" />

                                        <path d="M23.4694 47C29.8061 47 35.1161 44.9144 39.0179 41.3012L31.625 35.5437C29.6301 36.9244 26.9898 37.8937 23.4987 37.8937C17.2793 37.8937 12.0281 33.7812 10.1505 28.1412L9.88649 28.1706L2.61097 33.7812L2.52296 34.0456C6.36608 41.7125 14.287 47 23.4694 47Z" fill="#34A853" />

                                        <path d="M10.1212 28.1413C9.62245 26.6725 9.32908 25.1156 9.32908 23.5C9.32908 21.8844 9.62245 20.3275 10.0918 18.8588V18.5356L2.75765 12.8369L2.52296 12.9544C0.909439 16.1269 0 19.7106 0 23.5C0 27.2894 0.909439 30.8731 2.49362 34.0456L10.1212 28.1413Z" fill="#FBBC05" />

                                        <path d="M23.4694 9.07688C27.8699 9.07688 30.8622 10.9863 32.5344 12.5725L39.1645 6.11C35.0867 2.32063 29.8061 0 23.4694 0C14.287 0 6.36607 5.2875 2.49362 12.9544L10.0918 18.8588C11.9987 13.1894 17.25 9.07688 23.4694 9.07688Z" fill="#EB4335" />
                                    </svg>

                                    Sign in with Google
                                </a>

                                <div className="py-3 flex items-center text-xs text-[#9292a5] uppercase before:flex-1 before:border-t before:border-[#272737] before:me-6 after:flex-1 after:border-t after:border-[#272737] after:ms-6">
                                    Or
                                </div>
                            </div>

                            {/* Form */}
                            <form onSubmit={handleSubmit}>
                                <div className="grid gap-y-4">

                                    {/* Email */}
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="block text-sm mb-2 text-white"
                                        >
                                            Email address
                                        </label>

                                        <div className="relative">
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                className="py-2.5 sm:py-3 px-4 block w-full bg-[#191925] border border-[#272737] rounded-lg sm:text-sm text-white placeholder:text-[#9292a5] focus:border-violet-500 focus:ring-violet-500 outline-none transition"
                                                required
                                                aria-describedby="email-error"
                                                value={fromData.email}
                                                onChange={(e) => setFromData({ ...fromData, email: e.target.value })}
                                            />
                                        </div>

                                        <p
                                            className="hidden text-xs text-red-500 mt-2"
                                            id="email-error"
                                        >
                                            Please include a valid email address
                                        </p>
                                    </div>

                                    {/* Password */}
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <label
                                                htmlFor="password"
                                                className="block text-sm mb-2 text-white"
                                            >
                                                Password
                                            </label>
                                        </div>

                                        <div className="relative">
                                            <input
                                                type="password"
                                                id="password"
                                                name="password"
                                                className="py-2.5 sm:py-3 px-4 block w-full bg-[#191925] border border-[#272737] rounded-lg sm:text-sm text-white placeholder:text-[#9292a5] focus:border-violet-500 focus:ring-violet-500 outline-none transition"
                                                required
                                                aria-describedby="password-error"
                                                value={fromData.password}
                                                onChange={(e) => setFromData({ ...fromData, password: e.target.value })}
                                            />
                                        </div>

                                        <p
                                            className="hidden text-xs text-red-500 mt-2"
                                            id="password-error"
                                        >
                                            8+ characters required
                                        </p>
                                    </div>

                                    {/* Message */}
                                    {message && (
                                        <p className="text-sm text-center text-violet-400">
                                            {message}
                                        </p>
                                    )}


                                    {/* Remember me */}
                                    <div className="flex items-center">
                                        <input
                                            id="checkbox"
                                            name="checkbox"
                                            type="checkbox"
                                            className="shrink-0 size-4 bg-transparent border border-[#272737] rounded-sm text-violet-600 focus:ring-0"
                                        />

                                        <div className="ms-3">
                                            <label
                                                htmlFor="checkbox"
                                                className="text-sm text-white"
                                            >
                                                Remember me
                                            </label>
                                        </div>
                                    </div>

                                    {/* Submit */}
                                    <button
                                        disabled={!fromData.password}
                                        type="submit"
                                        className="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2 text-sm font-medium rounded-lg bg-blue-500 border border-blue-600 text-white hover:bg-blue-700 transition"
                                    >
                                        Sign in
                                    </button>

                                </div>
                            </form>

                        </div>
                    </div>
                </div>
            )}
        </>
    )


}

export default LoginRegister