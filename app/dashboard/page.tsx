import type { Metadata } from 'next';
import Link from 'next/link';
import { connection } from 'next/server';
import { auth } from '@/auth';
import SignOutButton from '@/components/SignOutButton';

export const metadata: Metadata = {
    title: 'Dashboard',
};

export default async function DashboardPage() {
    await connection();
    const session = await auth();
    const user = session?.user;

    return (
        <section>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <SignOutButton />
            </div>
            <p className="text-lg mb-6">Welcome, {user?.name}!</p>
            <Link
                href="/dashboard/projects"
                className="inline-block rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800"
            >
                Manage Projects
            </Link>
        </section>
    );
}