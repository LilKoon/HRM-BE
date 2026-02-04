export const TEXT_PERMISSIONS = {
    createUser: "create.user",
    updateUser: "update.user",
    viewUser: "view.user",
    manageUser: "manage.user",
    createRole: "create.role",
};

export const PERMISSIONS = [
    {
        permissions: TEXT_PERMISSIONS.viewUser,
        displayName: "List Users",
    },
    {
        permissions: TEXT_PERMISSIONS.viewUser,
        displayName: "Search Users",
    },
    {
        permissions: TEXT_PERMISSIONS.viewUser,
        displayName: "Sort Users",
    },
    {
        permissions: TEXT_PERMISSIONS.createUser,
        displayName: "Create User",
    },
    {
        permissions: TEXT_PERMISSIONS.viewUser,
        displayName: "View User Detail",
    },
    {
        permissions: TEXT_PERMISSIONS.updateUser,
        displayName: "Update Account",
    },
    {
        permissions: TEXT_PERMISSIONS.updateUser,
        displayName: "Update Profile",
    },
    {
        permissions: TEXT_PERMISSIONS.manageUser,
        displayName: "Change Status",
    },
    {
        permissions: TEXT_PERMISSIONS.manageUser,
        displayName: "Delete User",
    },
    {
        permissions: TEXT_PERMISSIONS.manageUser,
        displayName: "Restore User",
    },
    {
        permissions: TEXT_PERMISSIONS.createUser,
        displayName: "Seed Data",
    },

    {
        permissions: TEXT_PERMISSIONS.createRole,
        displayName: "Create role",
    },
];