import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Contact',
    description: 'How to contact Leilany Dumlao.',
};

export default function ContactPage() {
    return (
        <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-4">Contact Me</h1>
            <p className="text-lg text-gray-700">
                This page is coming soon. For now, you can reach me through GitHub.
            </p>
        </main>
    );
}