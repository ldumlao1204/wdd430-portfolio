import Link from 'next/link';

interface ProjectCardProps {
    id?: number;
    title: string;
    description: string;
    technologies: string[];
    link?: string;
}

export default function ProjectCard({ id, title, description, technologies, link }: ProjectCardProps) {
    return (
        <article className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-gray-700 mb-3">{description}</p>
            <p className="text-sm text-gray-600">
                <strong>Technologies:</strong> {technologies.join(', ')}
            </p>
            {link && (
                <p className="mt-2">
                    <a href={link} target="_blank" rel="noopener noreferrer" className="text-blue-800 hover:underline">View Project</a>
                </p>
            )}
            {id !== undefined && (
                <p className="mt-2">
                    <Link href={`/projects/${id}`} className="text-blue-800 hover:underline">
                        View details<span className="sr-only"> about {title}</span>
                    </Link>
                </p>
            )}
        </article>
    );
}