// components/sign-out-button.tsx
import { signOut } from '@/auth';

export default function SignOutButton() {
    return (
        <form
            action={async () => {
                'use server';
                await signOut({ redirectTo: '/' });
            }}
        >
            <button
                type="submit"
                className="rounded-lg border border-gray-300 px-4 py-2 font-medium hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                Sign Out
            </button>
        </form>
    );
}