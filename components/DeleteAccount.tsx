'use client'

import { FormEvent, useState } from 'react'
import emailjs from '@emailjs/browser'
import { FiAlertTriangle, FiCheckCircle, FiTrash2 } from 'react-icons/fi'
import Link from 'next/link'
import { Luckiest_Guy } from 'next/font/google'

const luckiest = Luckiest_Guy({ subsets: ['latin'], weight: ['400'] })

export default function DeleteAccount() {
    const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const submitRequest = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setStatus(null)
        setIsSubmitting(true)

        const form = event.currentTarget
        const formData = new FormData(form)
        const appName = String(formData.get('app_name') ?? '')
        const accountEmail = String(formData.get('user_email') ?? '')
        const name = String(formData.get('user_name') ?? '')

        try {
            await emailjs.send(
                'service_ld33rkt',
                'template_ttsco9i',
                {
                    user_name: name || 'Not provided',
                    user_email: accountEmail,
                    app_name: appName,
                    message: `Account deletion requested for ${appName}. Account email: ${accountEmail}.`,
                },
                'OP6bE_W8GV2eCXrft'
            )
            form.reset()
            setStatus({
                type: 'success',
                message: 'Your request has been sent. We will review it and contact you at the email address provided.',
            })
        } catch {
            setStatus({
                type: 'error',
                message: 'We could not send your request. Please email danladigifttoluwayi@gmail.com for help.',
            })
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <main className="bg-white dark:bg-slate-700 w-full min-h-[36rem] rounded-3xl mt-2 p-7 md:p-14 overflow-hidden overflow-y-auto hover:shadow-lg duration-700">
            <div className="flex items-center gap-3">
                <FiTrash2 className="text-red-500" size={30} aria-hidden="true" />
                <h1 className={`font-bold text-3xl md:text-4xl ${luckiest.className}`}>Delete account</h1>
            </div>

            <p className="mt-4">
                Use this form to request deletion of your account from either of our apps. Select the app your account
                belongs to and provide the email address associated with that account.
            </p>

            <div className="mt-6 flex gap-3 rounded-xl bg-[#FFEED9] dark:bg-slate-900 p-5" role="note">
                <FiAlertTriangle className="mt-1 shrink-0 text-orange-600" size={22} aria-hidden="true" />
                <p className="text-sm">
                    Account deletion is permanent and may remove your profile and associated data. Submitting this form
                    sends a request for review; it does not delete your account immediately. We may contact you to verify
                    that you own the account.
                </p>
            </div>

            {status && (
                <div
                    className={`mt-5 flex items-start gap-2 rounded-xl p-4 text-sm ${
                        status.type === 'success'
                            ? 'bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-100'
                            : 'bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-100'
                    }`}
                    role={status.type === 'success' ? 'status' : 'alert'}
                    aria-live="polite"
                >
                    {status.type === 'success' && <FiCheckCircle className="mt-0.5 shrink-0" aria-hidden="true" />}
                    <p>{status.message}</p>
                </div>
            )}

            <form className="mt-6 grid gap-4 rounded-xl bg-[#F2F7FC] dark:bg-slate-900 p-5 md:p-7" onSubmit={submitRequest}>
                <div className="flex flex-col gap-1">
                    <label className="font-semibold" htmlFor="app-name">App</label>
                    <select
                        required
                        id="app-name"
                        name="app_name"
                        defaultValue=""
                        className="w-full rounded-lg border-2 border-gray-200 bg-white p-3 outline-none transition focus:border-red-400 dark:border-slate-600 dark:bg-slate-800"
                    >
                        <option value="" disabled>Select the app</option>
                        <option value="Freelance Mate">Freelance Mate</option>
                        <option value="Lazan">Lazan</option>
                    </select>
                </div>

                <div className="flex flex-col gap-1">
                    <label className="font-semibold" htmlFor="account-email">Account email</label>
                    <input
                        required
                        type="email"
                        id="account-email"
                        name="user_email"
                        autoComplete="email"
                        className="w-full rounded-lg border-2 border-gray-200 bg-white p-3 outline-none transition focus:border-red-400 dark:border-slate-600 dark:bg-slate-800"
                        placeholder="Email address used in the app"
                    />
                </div>

                <div className="flex flex-col gap-1">
                    <label className="font-semibold" htmlFor="account-name">Name (optional)</label>
                    <input
                        type="text"
                        id="account-name"
                        name="user_name"
                        autoComplete="name"
                        className="w-full rounded-lg border-2 border-gray-200 bg-white p-3 outline-none transition focus:border-red-400 dark:border-slate-600 dark:bg-slate-800"
                        placeholder="Name on the account"
                    />
                </div>

                <p className="text-xs text-gray-600 dark:text-gray-300">
                    We will use these details only to identify your account and respond to this deletion request.
                    See our <Link href="/privacy-policy" className="underline">Privacy Policy</Link> for more information.
                </p>

                <button
                    className="btn btn-warning w-full"
                    type="submit"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Sending request...' : 'Request account deletion'}
                </button>
            </form>

            <p className="mt-4 text-sm">
                Prefer email? Contact{' '}
                <Link href="mailto:danladigifttoluwayi@gmail.com" className="underline">
                    danladigifttoluwayi@gmail.com
                </Link>{' '}
                and include the app name and account email.
            </p>
        </main>
    )
}
