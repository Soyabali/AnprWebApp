/** @format */

import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import {
    Box,
    Typography,
    Card,
    Button,
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    TablePagination,
    IconButton,
    Paper,
    Grid,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Add } from "@mui/icons-material";
import { useCallback, useEffect, useState } from "react";
import { CreateUserPayload, User, UserFilterState, UsersListResponse } from "./Types/user";
import TableHeader from "./components/TableHeader";
import { INITIAL_USER_FILTERS } from "./data/userData";
import UserTableRow from "./components/UserTableRow";
import { AddEditUserModal, ExportCameraModal, UserDetailsModal, UserFiltersModal } from "../../../components/Modals";
import { deleteApi, getApi, postApi, putApi } from "../../../Repository/Api";
import endPoints from "../../../Repository/apiConfig";
import CameraTableSkeleton from "../../../components/Skeleton/CameraTableSkeleton";
import axios from "axios";
import { BaseUrl, getAuthHeaders } from "../../../components/BaseURl/BaseUrl";
import { showToast } from "../../../components/common/toastService";


const UserManagement = () => {
    const navigate = useNavigate()
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [total, setTotal] = useState<number>(0);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [addEditModalOpen, setAddEditModalOpen] = useState<boolean>(false);
    const [userDetailsOpen, setUserDetailsOpen] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<UserFilterState>(INITIAL_USER_FILTERS);
    const [userData, setUserData] = useState<User[]>([]);
    const [exportModalOpen, setExportModalOpen] = useState(false);


    const [loading, setLoading] = useState(false);
    const [addloading, setAddLoading] = useState(false);
    const [editloading, setEditLoading] = useState(false);
    const [exportingLoading, setExportingLoading] = useState(false);

    const FetchUsers = async () => {
        await getApi<UsersListResponse>(endPoints.getallUserData
            (
                {
                    page: page + 1,
                    page_size: rowsPerPage,
                    search: appliedFilters.searchTerm,
                    role_id: appliedFilters.roleFilter,
                }
            ), {
            setLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch Users!",
            additionalFunctions: [
                (res) => {
                    setUserData(res.data);
                    setTotal(res.pagination.total);
                },
            ],
        });
    };

    useEffect(() => {
        FetchUsers();
    }, [page, rowsPerPage, appliedFilters]);


    const handleChangePage = useCallback(
        (_: unknown, newPage: number) => {
            setPage(newPage);
        },
        []
    );

    const handleChangeRowsPerPage = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    }, []);

    const handleOpenFilters = useCallback(() => {
        setFiltersModalOpen(true);
    }, []);


    const handleApplyFilters = useCallback((newFilters: UserFilterState) => {
        setAppliedFilters(newFilters);
        setPage(0);
        setFiltersModalOpen(false);
    }, []);

    const handleAddUser = useCallback(() => {
        setSelectedUser(null);
        setIsEditing(false);
        setAddEditModalOpen(true);
    }, []);

    const handleEditCamera = useCallback((user: User) => {
        setSelectedUser(user);
        setIsEditing(true);
        setAddEditModalOpen(true);
    }, []);

    const handleViewDetails = useCallback((user: User) => {
        setSelectedUser(user);
        setUserDetailsOpen(true);
    }, []);

    const handleDelete = useCallback(
        async (id: string) => {
            const res = await deleteApi(
                endPoints.deleteUser(id),
                {
                    useAuth: true,
                    successMsg: "User deleted successfully",
                    errorMsg: "Failed to delete user",
                }
            );

            if (res !== null) {
                FetchUsers();
            }
        },
        []
    );

    const handleSaveUser = useCallback(
        async (payload: Partial<CreateUserPayload>) => {
            if (isEditing && selectedUser) {
                // 🔵 EDIT USER
                const updatedUser = await putApi<User>(
                    `${endPoints.editUser(selectedUser.id)}`,
                    payload,
                    {
                        setLoading: setEditLoading,
                        useAuth: true,
                        successMsg: "User updated successfully",
                        errorMsg: "Failed to update user",
                    }
                );

                if (updatedUser) {
                    setUserData(prev =>
                        prev.map(user =>
                            user.id === selectedUser.id ? updatedUser : user
                        )
                    );
                    FetchUsers();
                }
            } else {
                // 🟢 ADD USER
                const newUser = await postApi<User>(
                    endPoints.createUser,
                    payload,
                    {
                        setLoading: setAddLoading,
                        useAuth: true,
                        successMsg: "User created successfully",
                        errorMsg: "Failed to create user",
                    }
                );

                if (newUser) {
                    setUserData(prev => [...prev, newUser]);
                    FetchUsers();
                }

            }

            setAddEditModalOpen(false);
        },
        [isEditing, selectedUser]
    );


    const handleExport = useCallback(
        async (reportType: "excel" | "csv" | "pdf") => {
            setExportingLoading(true); // ✅ start loader

            try {
                const response = await axios.get(
                    `${BaseUrl}${endPoints.exportUsers(
                        {
                            report_type: reportType,
                        }
                    )}`,
                    {
                        ...getAuthHeaders(),
                        responseType: "blob",
                    }
                );

                // ✅ filename from header
                const disposition = response.headers["content-disposition"];
                let fileName = `user_report.${reportType === "excel" ? "xlsx" : reportType}`;

                if (disposition) {
                    const match = disposition.match(/filename="?(.+)"?/);
                    if (match?.[1]) fileName = match[1];
                }

                // ✅ create blob
                const blob = new Blob([response.data], {
                    type: response.headers["content-type"],
                });

                const url = window.URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = fileName;
                document.body.appendChild(link);
                link.click();

                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);

                showToast("User exported successfully", "success");
                FetchUsers();
            } catch (error) {
                showToast("Failed to export user", "error");
            } finally {
                setExportingLoading(false); // ✅ stop loader ALWAYS
            }
        },
        []
    );



    return (
        <DashboardLayout>
            <Box>
                {/* Page Header */}
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <IconButton
                            onClick={() => navigate(-1)}
                            sx={{
                                background: "rgba(0, 119, 255, 0.1)",
                                "&:hover": {
                                    background: "rgba(0, 119, 255, 0.2)",
                                },
                            }}
                        >
                            <ArrowBackIcon sx={{ fontSize: "20px" }} />
                        </IconButton>

                        <Box>
                            <Typography component="h2"
                                sx={{
                                    fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
                                    fontWeight: 600,
                                    color: "text.primary",
                                    lineHeight: 1.3,
                                }}>
                                User Management
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => navigate('/system-settings/user-management/roles')}
                            sx={{ borderRadius: '5px', fontSize: "13px", boxShadow: "none" }}
                        >
                            View All Roles
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<Add />}
                            onClick={handleAddUser}
                            sx={{ borderRadius: '5px', fontSize: "13px", boxShadow: "none" }}
                        >
                            Add New User
                        </Button>
                    </Box>
                </Box>


                {/* Main Table */}
                <Card sx={{
                    p: 1,
                    borderRadius: '5px',
                    height: "100%",
                    background: "#ffffff",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: " rgba(0, 0, 0, 0.24) 0px 3px 8px",
                }}>
                    {/* Table Header */}
                    <TableHeader
                        onExport={() => setExportModalOpen(true)}
                        onOpenFilters={handleOpenFilters}
                        appliedFilters={appliedFilters}
                        filteredCount={userData.length}
                        totalCount={userData.length}
                    />

                    {/* Table */}
                    {loading ?
                        <CameraTableSkeleton rows={rowsPerPage} header={5} />
                        :
                        <TableContainer component={Paper}
                            variant="outlined"
                            sx={{
                                border: '1px solid rgba(0, 119, 255, 0.2)',
                                borderRadius: 1,
                                '& .MuiTable-root': {
                                    borderCollapse: 'collapse',
                                    borderRadius: 0
                                }
                            }}>
                            <Table size="small">
                                <TableHead sx={{
                                    background: "linear-gradient(135deg, #0077ff10 0%, #00b7ff10 100%)",
                                    borderBottom: "1px solid rgba(0,0,0,0.08)",
                                    "& .MuiTableCell-root": {
                                        fontWeight: 600,
                                        fontSize: { xs: 12, sm: 13 },
                                        color: "black",
                                        px: { xs: 1, sm: 1.2 },
                                        py: { xs: 0.75, sm: 1 },
                                        whiteSpace: { xs: "nowrap", sm: "nowrap" }
                                    },
                                }}>
                                    <TableRow>
                                        {[
                                            "Sr No.",
                                            "User Name",
                                            "User Role",
                                            "User Created at",
                                            "Actions",
                                        ].map((label) => (
                                            <TableCell
                                                key={label}
                                                align={label === "Actions" ? "center" : "left"}
                                            >
                                                {label}
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                </TableHead>
                                <TableBody sx={{
                                    "& .MuiTableCell-root": {
                                        borderBottom: "1px solid rgba(0, 119, 255, 0.15)",
                                        px: { xs: 1, sm: 1.2 },
                                        py: { xs: 0.75, sm: 1 },
                                        fontSize: { xs: 12, sm: 13 },
                                        whiteSpace: { xs: "nowrap", sm: "nowrap" },
                                    },
                                }}>
                                    {userData.length > 0 ? (
                                        userData.map((user, index) => (
                                            <UserTableRow
                                                key={user.id}
                                                index={index}
                                                page={page}
                                                rowsPerPage={rowsPerPage}
                                                user={user}
                                                onViewDetails={handleViewDetails}
                                                onEditUser={handleEditCamera}
                                                onDelete={handleDelete}
                                            />
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell
                                                colSpan={5}
                                                align="center"
                                                sx={{
                                                    py: 6,
                                                    borderRight: "none",
                                                }}
                                            >
                                                <Box
                                                    sx={{
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        alignItems: "center",
                                                        gap: 1,
                                                        color: "text.secondary",
                                                    }}
                                                >
                                                    <Typography variant="h6" fontWeight={600}>
                                                        No records found
                                                    </Typography>
                                                    <Typography variant="body2">
                                                        Try adjusting your filters or search keywords.
                                                    </Typography>
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    }

                    {/* Pagination */}
                    <Grid container spacing={2} alignItems="center" sx={{ p: 1 }}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            {/* Summary */}
                            <Typography variant="caption" color="text.secondary">
                                Showing {Math.min(rowsPerPage, userData.length - page * rowsPerPage)} of {userData.length} users
                            </Typography>
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TablePagination
                                rowsPerPageOptions={[10, 15, 20]}
                                component="div"
                                count={total}
                                rowsPerPage={rowsPerPage}
                                page={page}
                                onPageChange={handleChangePage}
                                onRowsPerPageChange={handleChangeRowsPerPage}
                                sx={{
                                    '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
                                        fontSize: '0.8rem'
                                    }
                                }}
                            />
                        </Grid>
                    </Grid>
                </Card>
            </Box>


            {/* Modals */}
            <AddEditUserModal
                open={addEditModalOpen}
                onClose={() => setAddEditModalOpen(false)}
                onSave={handleSaveUser}
                user={selectedUser}
                isEdit={isEditing}
                loading={isEditing ? editloading : addloading}
            />

            <UserDetailsModal
                open={userDetailsOpen}
                onClose={() => setUserDetailsOpen(false)}
                user={selectedUser}
            />

            <UserFiltersModal
                open={filtersModalOpen}
                onClose={() => setFiltersModalOpen(false)}
                onApplyFilters={handleApplyFilters}
                initialFilters={appliedFilters}
            />
            <ExportCameraModal
                open={exportModalOpen}
                onClose={() => setExportModalOpen(false)}
                loading={exportingLoading}
                onDownload={(type) => {
                    handleExport(type);
                    setExportModalOpen(false);
                }}
            />
        </DashboardLayout >
    );
};

export default UserManagement;