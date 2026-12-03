// app/login/page.tsx  
import type { Metadata } from 'next';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
    title: 'Sign In',
    robots: { index: false },
};

export default function LoginPage() {
    return (
        <main className="flex-1 flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-sm">
                <h1 className="text-3xl font-bold mb-6">Sign In</h1>
                <LoginForm />
            </div>
        </main>
    );
}