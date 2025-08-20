import { useMemo } from 'react';
import { useAuth } from '@/context';

type PermissionCheckType = 'can' | 'canAny' | 'canAll';

const usePermissions = () => {
    const { user } = useAuth();

    const userKeys = useMemo(() => {
        const perms = user?.permissions ?? [];
        return new Set(perms);
    }, [user?.permissions]);

    const can = (perm: string) => userKeys.has(perm);

    const canAny = (perms: string | string[]) => {
        const arr = Array.isArray(perms) ? perms : [perms];
        return arr.some(p => userKeys.has(p));
    };

    const canAll = (perms: string | string[]) => {
        const arr = Array.isArray(perms) ? perms : [perms];
        return arr.every(p => userKeys.has(p));
    };

    const check = (checkType: PermissionCheckType, perms: string | string[]) => {
        switch (checkType) {
            case 'can': return can(perms as string);
            case 'canAny': return canAny(perms);
            case 'canAll': return canAll(perms);
        }
    };

    return { can, canAny, canAll, check, user };
};

export default usePermissions;
