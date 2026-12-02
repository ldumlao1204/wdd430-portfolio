'use client';

import { useActionState } from 'react';
import { authenticate } from '@/lib/actions';

const inputClasses =
    'w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500';

export default function LoginForm() {
    const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);

    return (
        <form action={formAction} className="space-y-5">
            <div>
                <label htmlFor="email" className="block mb-1 font-medium">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" required className={inputClasses} />
            </div>

            <div>
                <label htmlFor="password" className="block mb-1 font-medium">Password</label>
                <input id="password" name="password" type="password" autoComplete="current-password" minLength={6} required className={inputClasses} />
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isPending ? 'Signing in...' : 'Sign In'}
            </button>

            <div aria-live="polite">
                {errorMessage && <p className="text-sm text-red-700">{errorMessage}</p>}
            </div>
        </form>
    );
}