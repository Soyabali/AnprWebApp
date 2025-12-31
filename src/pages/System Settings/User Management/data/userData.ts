import { User, UserRole } from "../Types/user";

export const SAMPLE_USER_DATA: User[] = [
    {
        id: "user-001",
        username: "lucky",
        password: "HQ-001",
        role: "User",
    },
    {
        id: "user-002",
        username: "lucky",
        password: "HQ-001",
        role: "User",
    },
    {
        id: "user-003",
        username: "lucky",
        password: "HQ-001",
        role: "User",
    },
    {
        id: "user-004",
        username: "lucky",
        password: "HQ-001",
        role: "User",
    },
    {
        id: "user-005",
        username: "lucky",
        password: "HQ-001",
        role: "User",
    },
    {
        id: "user-006",
        username: "lucky",
        password: "HQ-001",
        role: "User",
    },
    {
        id: "user-007",
        username: "lucky",
        password: "HQ-001",
        role: "User",

    },
    {
        id: "user-008",
        username: "lucky",
        password: "HQ-001",
        role: "User",

    },
];

export const SAMPLE_USER_ROLE_DATA: UserRole[] = [
    {
        id: "role-001",
        role: "Admin",
        permissions: [
            "Dashboard",
            "Live Monitoring",
            "System Settings",
        ],
    },
    {
        id: "role-002",
        role: "User",
        permissions: [
            "Dashboard",
            "Live Monitoring",
        ],
    },
    {
        id: "role-003",
        role: "Manager",
        permissions: [
            "Dashboard",
            "Live Monitoring",
            "System Settings",
            "Reports",
        ],
    },
    {
        id: "role-004",
        role: "Super Admin",
        permissions: [
            "Dashboard",
            "Live Monitoring",
            "Query Records",
            "Reports",
            "System Settings",
        ],
    },
    {
        id: "role-005",
        role: "Viewer",
        permissions: [
            "Dashboard",
        ],
    },
    {
        id: "role-006",
        role: "Operator",
        permissions: [
            "Dashboard",
            "Live Monitoring",
            "Query Records",
        ],
    },
    {
        id: "role-007",
        role: "Auditor",
        permissions: [
            "Dashboard",
            "Reports",
        ],
    },
    {
        id: "role-008",
        role: "Support",
        permissions: [
            "Dashboard",
            "Live Monitoring",
            "System Logs",
        ],
    },
];

export const INITIAL_USER_FILTERS = {
    searchTerm: "",
    role: "all",
};

export const INITIAL_USER_ROLE_FILTERS = {
    searchTerm: "",
    role: "all",
};