import type { CollectionConfig } from 'payload';
import { isAdmin, isAdminField, isStaff } from '../access';

export const Users: CollectionConfig = {
    slug: 'users',
    labels: { singular: 'User', plural: 'Users' },
    auth: true,
    admin: {
        useAsTitle: 'email',
        defaultColumns: ['email', 'name', 'role'],
        group: 'Pengaturan',
    },
    access: {
        // Hanya user yang sudah login yang boleh masuk ke Admin Panel.
        admin: ({ req: { user } }) => Boolean(user),
        // User pertama dibuat lewat form "Create first user" (tidak melewati access ini).
        create: isAdmin,
        read: ({ req: { user } }) => {
            if (!user) return false;
            return user.role === 'admin' ? true : { id: { equals: user.id } };
        },
        update: ({ req: { user } }) => {
            if (!user) return false;
            return user.role === 'admin' ? true : { id: { equals: user.id } };
        },
        delete: isAdmin,
    },
    fields: [
        { name: 'name', type: 'text', label: 'Nama' },
        {
            name: 'role',
            type: 'select',
            label: 'Peran',
            required: true,
            defaultValue: 'editor',
            saveToJWT: true,
            options: [
                { label: 'Admin (kelola konten & user)', value: 'admin' },
                { label: 'Editor (kelola konten)', value: 'editor' },
            ],
            access: {
                create: isAdminField,
                update: isAdminField,
            },
            hooks: {
                // User pertama otomatis menjadi admin, supaya tidak terkunci dari CMS.
                beforeChange: [
                    async ({ req, operation, value }) => {
                        if (operation !== 'create') return value;
                        const { totalDocs } = await req.payload.count({ collection: 'users', req });
                        return totalDocs === 0 ? 'admin' : value;
                    },
                ],
            },
        },
    ],
};