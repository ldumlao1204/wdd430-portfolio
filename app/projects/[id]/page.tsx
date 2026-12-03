import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjectById } from '@/lib/projects-db';

async function loadProject(idFromUrl: string) {
    const id = Number(idFromUrl);
    if (!Number.isInteger(id) || id < 1) {
        return null;
    }
    return getProjectById(id);
}

export async function generateMetadata(props: PageProps<'/projects/[id]'>): Promise<Metadata> {
    const { id } = await props.params;
    const project = await loadProject(id);

    if (!project) {
        return { title: 'Project Not Found' };
    }

    return {
        title: project.title,
        description: project.description,
    };
}

export default async function ProjectDetailPage(props: PageProps<'/projects/[id]'>) {
    const { id } = await props.params;
    const project = await loadProject(id);

    if (!project) {
        notFound();
    }

    return (
        <article>
            <h1 className="text-3xl font-bold mb-4">{project.title}</h1>
            <p className="text-lg text-gray-700 mb-6">{project.description}</p>
            <h2 className="text-xl font-semibold mb-2">Technologies</h2>
            <ul className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                    <li key={tech} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-800">{tech}</li>
                ))}
            </ul>
            {project.link && (
                <p className="mb-6">
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-blue-800 hover:underline">View Project</a>
                </p>
            )}
            <Link href="/projects" className="text-blue-700 hover:underline">← Back to Projects</Link>
        </article>
    );
}