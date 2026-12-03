import type { Metadata } from 'next';
import Link from 'next/link';
import { getProjects } from '@/lib/projects-db';
import { EditButton, DeleteButton } from '@/components/ProjectActions';

export const metadata: Metadata = {
    title: 'Manage Projects',
};

export default async function DashboardProjectsPage() {
    const projects = await getProjects();

    return (
        <section>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <h1 className="text-3xl font-bold">Manage Projects</h1>
                <Link
                    href="/dashboard/projects/new"
                    className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800"
                >
                    + Add Project
                </Link>
            </div>

            {projects.length > 0 ? (
                <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white">
                    {projects.map((project) => (
                        <li key={project.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
                            <div>
                                <p className="font-semibold">{project.title}</p>
                                <p className="text-sm text-gray-600">
                                    {project.type === 'opensource' ? 'Open Source' : 'School'}
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <EditButton id={project.id} title={project.title} />
                                <DeleteButton id={project.id} title={project.title} />
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-gray-600">No projects yet.</p>
            )}
        </section>
    );
}