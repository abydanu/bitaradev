import type { Access, FieldAccess } from 'payload';

/** Semua user terdaftar di CMS adalah staf (role admin atau editor). */
export const isStaff: Access = ({ req: { user } }) => Boolean(user);

export const isAdmin: Access = ({ req: { user } }) => user?.role === 'admin';

export const isAdminField: FieldAccess = ({ req: { user } }) => user?.role === 'admin';

/** Staf melihat semuanya; publik hanya konten yang berstatus aktif. */
export const readActiveOnly: Access = ({ req: { user } }) => (user ? true : { active: { equals: true } });

/** Staf melihat semuanya (termasuk draft); publik hanya konten yang sudah dipublikasikan. */
export const readPublishedOnly: Access = ({ req: { user } }) =>
    user ? true : { _status: { equals: 'published' } };