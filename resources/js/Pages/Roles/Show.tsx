import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { permission } from 'process';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Role Show',
        href: '/roles',
    },
];

export default function Edit({ role, permissions }) {

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Role Create" />
            <div className='p-3'>
                <Link href={route('roles.index')} className="cursor-pointer px-3 py-2 text-xs font-medium text-white bg-blue-500 hover:bg-blue-600 rounded mr-2">
                    Back
                </Link>
                <div>
                    <p><strong>Name:</strong>{role.name}</p>
                    <p><strong>Permissions:</strong></p>
                    {permissions.map((permission) =>
                        <span key="1" className='mr-1 bg-green-100 text-green-800 text-xs font-medium px-2 '>
                            {permission}
                        </span>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
