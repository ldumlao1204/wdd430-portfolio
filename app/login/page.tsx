// app/login/page.tsx  
import LoginForm from '@/components/LoginForm';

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