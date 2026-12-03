import type { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
    robots: { index: false },
};

export default function DashboardLayout({ children }: LayoutProps<'/dashboard'>) {
    return (
        <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-12">
            <Suspense fallback={<p role="status" className="text-gray-600">Loading dashboard...</p>}>
                {children}
            </Suspense>
        </main>
    );
}