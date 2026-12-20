import type { Access, FieldAccess } from 'payload';

export const isStaff: Access = ({ req: { user } }) => Boolean(user);

export const isAdmin: Access = ({ req: { user } }) => user?.role === 'admin';

export const isAdminField: FieldAccess = ({ req: { user } }) => user?.role === 'admin';

export const readActiveOnly: Access = ({ req: { user } }) => (user ? true : { active: { equals: true } });

export const readPublishedOnly: Access = ({ req: { user } }) =>
    user ? true : { _status: { equals: 'published' } };