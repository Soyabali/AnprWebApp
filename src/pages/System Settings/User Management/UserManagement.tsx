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
    Snackbar,
    Alert,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Add } from "@mui/icons-material";
import { useCallback, useEffect, useState } from "react";
import { CreateUserPayload, NotificationState, User, UserFilterState } from "./Types/user";
import TableHeader from "./components/TableHeader";
import { INITIAL_USER_FILTERS } from "./data/userData";
import { useFilteredUsers } from "./hooks/useUserFilters";
import UserTableRow from "./components/UserTableRow";
import { AddEditUserModal, UserDetailsModal, UserFiltersModal } from "../../../components/Modals";
import { deleteApi, getApi, postApi, putApi } from "../../../Repository/Api";
import endPoints from "../../../Repository/apiConfig";


const UserManagement = () => {
    const navigate = useNavigate()
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [addEditModalOpen, setAddEditModalOpen] = useState<boolean>(false);
    const [userDetailsOpen, setUserDetailsOpen] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<UserFilterState>(INITIAL_USER_FILTERS);
    const [userData, setUserData] = useState<User[]>([]);
    // const [detailsModalOpen, setDetailsModalOpen] = useState<boolean>(false);
    const [notification, setNotification] = useState<NotificationState>({
        open: false,
        message: '',
        severity: 'success'
    });

    const [loading, setLoading] = useState(false);

    const FetchUsers = async () => {
        await getApi<{ data: User[] }>(endPoints.getallUserData, {
            setLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch Users!",
            additionalFunctions: [
                (res) => {
                    setUserData(res.data);
                },
            ],
        });
    };

    useEffect(() => {
        FetchUsers();
    }, []);


    const userRecords: User[] = userData;

    // Custom hooks for optimized calculations
    const filteredUser = useFilteredUsers(userRecords, appliedFilters);



    const handleAddUser = useCallback(() => {
        setSelectedUser(null);
        setIsEditing(false);
        setAddEditModalOpen(true);
    }, []);


    const handleExport = useCallback(() => {
        alert("Export functionality would be implemented here");
    }, []);


    const handleOpenFilters = useCallback(() => {
        setFiltersModalOpen(true);
    }, []);



    const handleViewDetails = useCallback((user: User) => {
        setSelectedUser(user);
        setUserDetailsOpen(true);
    }, []);

    const handleEditCamera = useCallback((user: User) => {
        setSelectedUser(user);
        setIsEditing(true);
        setAddEditModalOpen(true);
    }, []);



    const handleDelete = useCallback(
        async (id: number) => {
            const res = await deleteApi(
                endPoints.deleteUser(id),
                {
                    setLoading,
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

    const handleCloseNotification = useCallback(() => {
        setNotification(prev => ({ ...prev, open: false }));
    }, []);



    const handleSaveUser = useCallback(
        async (payload: Partial<CreateUserPayload>) => {
            if (isEditing && selectedUser) {
                // 🔵 EDIT USER
                const updatedUser = await putApi<User>(
                    `${endPoints.editUser(selectedUser.id)}`,
                    payload,
                    {
                        setLoading,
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
                        setLoading,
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


    const handleApplyFilters = useCallback((newFilters: UserFilterState) => {
        setAppliedFilters(newFilters);
        setPage(0);
    }, []);

    return (
        <DashboardLayout>
            <Box>
                {/* Page Header */}
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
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
                            <ArrowBackIcon />
                        </IconButton>

                        <Box>
                            <Typography variant="h5" fontWeight={700}>
                                User Management
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => navigate('/system-settings/user-management/roles')}
                            sx={{ borderRadius: '5px', }}
                        >
                            View All Roles
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<Add />}
                            onClick={handleAddUser}
                            sx={{ borderRadius: '5px', }}
                        >
                            Add New User
                        </Button>
                    </Box>
                </Box>


                {/* Main Table */}
                <Card sx={{
                    borderRadius: 1,
                    border: "1px solid rgba(0, 119, 255, 0.1)",
                    boxShadow: "0 4px 12px rgba(0, 119, 255, 0.05)",
                    overflow: "hidden"
                }}>
                    {/* Table Header */}
                    <TableHeader
                        onExport={handleExport}
                        onOpenFilters={handleOpenFilters}
                        appliedFilters={appliedFilters}
                        filteredCount={filteredUser.length}
                        totalCount={userRecords.length}
                    />

                    {/* Table */}
                    <TableContainer sx={{
                        border: '1px solid rgba(0, 119, 255, 0.2)',
                        '& .MuiTable-root': {
                            borderCollapse: 'collapse',
                        }
                    }}>
                        <Table sx={{ minWidth: 650 }} size="small">
                            <TableHead sx={{
                                background: "linear-gradient(135deg, #0077ff10 0%, #00b7ff10 100%)",
                                '& .MuiTableCell-root': {
                                    borderRight: '1px solid rgba(0, 119, 255, 0.15)',
                                    '&:last-child': {
                                        borderRight: 'none',
                                    }
                                }
                            }}>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Sr No.</TableCell>
                                    {/* <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>User ID</TableCell> */}
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>User Name</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>User Role</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>User Created at</TableCell>
                                    <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }} align="center">Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody sx={{
                                '& .MuiTableCell-root': {
                                    borderRight: '1px solid rgba(0, 119, 255, 0.15)',
                                    '&:last-child': {
                                        borderRight: 'none',
                                    }
                                }
                            }}>
                                {loading ? (
                                    <TableRow>
                                        <TableCell colSpan={9} align="center" sx={{ py: 6 }}>
                                            <Typography variant="body1">Loading users...</Typography>
                                        </TableCell>
                                    </TableRow>
                                ) :
                                    filteredUser.length > 0 ? (
                                        filteredUser
                                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                            .map((user, index) => (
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
                                                colSpan={9}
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

                    {/* Pagination */}
                    <TablePagination
                        rowsPerPageOptions={[10, 15, 20]}
                        component="div"
                        count={filteredUser.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                        sx={{ border: 0 }}
                    />

                    {/* Summary */}
                    <Box sx={{
                        mt: 1,
                        p: 1,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                    }}>
                        <Typography variant="caption" color="text.secondary">
                            Showing {Math.min(rowsPerPage, filteredUser.length - page * rowsPerPage)} of {filteredUser.length} users
                        </Typography>
                    </Box>
                </Card>
            </Box>


            {/* Modals */}
            <AddEditUserModal
                open={addEditModalOpen}
                onClose={() => setAddEditModalOpen(false)}
                onSave={handleSaveUser}
                user={selectedUser}
                isEdit={isEditing}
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

            {/* Notification Snackbar */}
            <Snackbar
                open={notification.open}
                autoHideDuration={4000}
                onClose={handleCloseNotification}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert
                    onClose={handleCloseNotification}
                    severity={notification.severity}
                    sx={{ width: '100%' }}
                >
                    {notification.message}
                </Alert>
            </Snackbar>
        </DashboardLayout>
    );
};

export default UserManagement;