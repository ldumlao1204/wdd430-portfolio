import Link from 'next/link';
import { deleteProject } from '@/lib/actions';

interface ProjectActionProps {
    id: number;
    title: string;
}

export function EditButton({ id, title }: ProjectActionProps) {
    return (
        <Link
            href={`/dashboard/projects/${id}/edit`}
            className="text-sm font-medium text-blue-700 hover:underline underline-offset-4"
        >
            Edit<span className="sr-only"> {title}</span>
        </Link>
    );
}

export function DeleteButton({ id, title }: ProjectActionProps) {
    return (
        <form action={deleteProject.bind(null, id)}>
            <button type="submit" className="text-sm font-medium text-red-700 hover:underline underline-offset-4">
                Delete<span className="sr-only"> {title}</span>
            </button>
        </form>
    );
}