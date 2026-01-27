const TEXT_PERMISSIONS = {
    createUser: "create.user",
    updateUser: "update.user",
    viewUser: "view.user",
    manageUser: "manage.user",
    createRole: "create.role",
};

export const PERMISSIONS = [
    {
        path: "/manager/list",
        method: "GET",
        permissions: TEXT_PERMISSIONS.viewUser,
        displayName: "List Users",
    },
    {
        path: "/manager/search",
        method: "GET",
        permissions: TEXT_PERMISSIONS.viewUser,
        displayName: "Search Users",
    },
    {
        path: "/manager/sort",
        method: "GET",
        permissions: TEXT_PERMISSIONS.viewUser,
        displayName: "Sort Users",
    },
    {
        path: "/manager/create",
        method: "POST",
        permissions: TEXT_PERMISSIONS.createUser,
        displayName: "Create User",
    },
    {
        path: "/manager/detail/:id",
        method: "GET",
        permissions: TEXT_PERMISSIONS.viewUser,
        displayName: "View User Detail",
    },
    {
        path: "/manager/updateUserAccount/:id",
        method: "PATCH",
        permissions: TEXT_PERMISSIONS.updateUser,
        displayName: "Update Account",
    },
    {
        path: "/manager/updateUserProfile/:id",
        method: "PATCH",
        permissions: TEXT_PERMISSIONS.updateUser,
        displayName: "Update Profile",
    },
    {
        path: "/manager/changeStatus/:id",
        method: "PATCH",
        permissions: TEXT_PERMISSIONS.manageUser,
        displayName: "Change Status",
    },
    {
        path: "/manager/deleteUser/:id",
        method: "DELETE",
        permissions: TEXT_PERMISSIONS.manageUser,
        displayName: "Delete User",
    },
    {
        path: "/manager/restoreUser/:id",
        method: "POST",
        permissions: TEXT_PERMISSIONS.manageUser,
        displayName: "Restore User",
    },
    {
        path: "/manager/seed",
        method: "POST",
        permissions: TEXT_PERMISSIONS.createUser,
        displayName: "Seed Data",
    },

    {
        path: "/roles",
        method: "POST",
        permissions: TEXT_PERMISSIONS.createRole,
        displayName: "Create role",
    },
];