export const TEXT_PERMISSIONS_ROLE = {
    createRole: "create.role",
    updateRole: "update.role",
    deleteRole: "delete.role"
}

export const PERMISSIONS = [
    {
        permissions: TEXT_PERMISSIONS_ROLE.createRole,
        displayName: "Create role",
    },
    {
        permissions: TEXT_PERMISSIONS_ROLE.updateRole,
        displayName: "Update role",
    },
    {
        permissions: TEXT_PERMISSIONS_ROLE.deleteRole,
        displayName: "Delete role",
    },
]