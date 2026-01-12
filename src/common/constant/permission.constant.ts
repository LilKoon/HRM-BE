const TEXT_PERMISSIONS = {
    createUser: "create.user",
    updateUser: "update.user",
    createRole: "create.role",
};

export const PERMISSIONS = [
    {
        path: "/users",
        method: "POST",
        permissions: TEXT_PERMISSIONS.createUser,
        displayName: "Create user",
    },
    {
        path: "/users",
        method: "PUT",
        permissions: TEXT_PERMISSIONS.updateUser,
        displayName: "Update user",
    },
    {
        path: "/roles",
        method: "POST",
        permissions: TEXT_PERMISSIONS.createRole,
        displayName: "Create role",
    },
];