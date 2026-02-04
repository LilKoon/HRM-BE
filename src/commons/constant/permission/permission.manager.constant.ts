export const TEXT_PERMISSIONS_MANAGER = {
    createUser: "create.user",
    updateUser: "update.user",
    viewUser: "view.user",
    manageUser: "manage.user",
    createRole: "create.role",
};

export const PERMISSIONS = [
    {
        permissions: TEXT_PERMISSIONS_MANAGER.viewUser,
        displayName: "List Users",
    },
    {
        permissions: TEXT_PERMISSIONS_MANAGER.viewUser,
        displayName: "Search Users",
    },
    {
        permissions: TEXT_PERMISSIONS_MANAGER.viewUser,
        displayName: "Sort Users",
    },
    {
        permissions: TEXT_PERMISSIONS_MANAGER.createUser,
        displayName: "Create User",
    },
    {
        permissions: TEXT_PERMISSIONS_MANAGER.viewUser,
        displayName: "View User Detail",
    },
    {
        permissions: TEXT_PERMISSIONS_MANAGER.updateUser,
        displayName: "Update Account",
    },
    {
        permissions: TEXT_PERMISSIONS_MANAGER.updateUser,
        displayName: "Update Profile",
    },
    {
        permissions: TEXT_PERMISSIONS_MANAGER.manageUser,
        displayName: "Change Status",
    },
    {
        permissions: TEXT_PERMISSIONS_MANAGER.manageUser,
        displayName: "Delete User",
    },
    {
        permissions: TEXT_PERMISSIONS_MANAGER.manageUser,
        displayName: "Restore User",
    },
    {
        permissions: TEXT_PERMISSIONS_MANAGER.createUser,
        displayName: "Seed Data",
    },


];