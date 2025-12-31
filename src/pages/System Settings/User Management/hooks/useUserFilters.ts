import { useMemo } from 'react';
import { User, UserFilterState, UserRole, UserRoleFilterState } from '../Types/user';

export const useFilteredUsers = (users: User[], filters: UserFilterState) => {
    return useMemo(() => {
        return users.filter(user => {
            const matchesSearch = filters.searchTerm === "" ||
                user.username.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
                user.role.name.toLowerCase().includes(filters.searchTerm.toLowerCase());

            const matchesRole = filters.role === "all" || user.role.name === filters.role;


            return matchesSearch && matchesRole;
        });
    }, [users, filters]);
};


export const useFilteredUsersRole = (usersRole: UserRole[], filters: UserRoleFilterState) => {
    return useMemo(() => {
        return usersRole.filter(userrole => {
            const matchesSearch = filters.searchTerm === "" ||
                userrole.name.toLowerCase().includes(filters.searchTerm.toLowerCase())

            return matchesSearch;
        });
    }, [usersRole, filters]);
};
