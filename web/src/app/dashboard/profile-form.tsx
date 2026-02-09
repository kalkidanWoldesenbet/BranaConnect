'use client'

import { useActionState } from 'react'
import { updateProfile } from './actions'

const initialState = {
    error: '',
    success: '',
}

type Profile = {
    full_name: string | null
    bio: string | null
    role: 'reader' | 'writer'
}

export default function ProfileForm({ profile }: { profile: Profile }) {
    const [state, formAction, isPending] = useActionState(updateProfile, initialState)

    return (
        <form action={formAction} className="space-y-6">
            <div>
                <label htmlFor="fullName" className="block text-sm font-medium leading-6 text-gray-900">
                    Full Name
                </label>
                <div className="mt-2">
                    <input
                        type="text"
                        name="fullName"
                        id="fullName"
                        defaultValue={profile.full_name || ''}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 pl-3"
                    />
                </div>
            </div>

            <div>
                <label htmlFor="bio" className="block text-sm font-medium leading-6 text-gray-900">
                    Bio
                </label>
                <div className="mt-2">
                    <textarea
                        id="bio"
                        name="bio"
                        rows={3}
                        defaultValue={profile.bio || ''}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 pl-3"
                    />
                </div>
                <p className="mt-3 text-sm leading-6 text-gray-600">Write a few sentences about yourself.</p>
            </div>

            <div>
                <label htmlFor="role" className="block text-sm font-medium leading-6 text-gray-900">
                    Role
                </label>
                <div className="mt-2">
                    <select
                        id="role"
                        name="role"
                        defaultValue={profile.role || 'reader'}
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:max-w-xs sm:text-sm sm:leading-6 pl-3"
                    >
                        <option value="reader">Reader</option>
                        <option value="writer">Writer</option>
                    </select>
                </div>
                <p className="mt-3 text-sm leading-6 text-gray-600">Writers can publish stories; Readers can read and comment.</p>
            </div>

            {state?.error && (
                <div className="rounded-md bg-red-50 p-4">
                    <div className="flex">
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-red-800">Error</h3>
                            <div className="mt-2 text-sm text-red-700">
                                <p>{state.error}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {state?.success && (
                <div className="rounded-md bg-green-50 p-4">
                    <div className="flex">
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-green-800">Success</h3>
                            <div className="mt-2 text-sm text-green-700">
                                <p>{state.success}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex justify-end gap-x-3">
                <button
                    type="submit"
                    disabled={isPending}
                    className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50"
                >
                    {isPending ? 'Saving...' : 'Save'}
                </button>
            </div>
        </form>
    )
}
