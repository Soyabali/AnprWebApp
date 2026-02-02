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
import { CreateUserRolePayload, UserRole, UserRoleFilterState, UsersRoleListResponse } from "./Types/user";
import { INITIAL_USER_ROLE_FILTERS } from "./data/userData";
import { AddEditUserRoleModal, ExportCameraModal, UserRoleFiltersModal } from "../../../components/Modals";
import TableHeaderRole from "./components/TableHeaderRole";
import UserRoleTableRow from "./components/UserRoleTableRow";
import { deleteApi, getApi, postApi, putApi } from "../../../Repository/Api";
import endPoints from "../../../Repository/apiConfig";
import CameraTableSkeleton from "../../../components/Skeleton/CameraTableSkeleton";
import { showToast } from "../../../components/common/toastService";
import { BaseUrl, getAuthHeaders } from "../../../components/BaseURl/BaseUrl";
import axios from "axios";


const UserRoleManagement = () => {
    const navigate = useNavigate()
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [total, setTotal] = useState<number>(0);
    const [selectedUserRole, setSelectedUserRole] = useState<UserRole | null>(null);
    const [addEditModalOpen, setAddEditModalOpen] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<UserRoleFilterState>(INITIAL_USER_ROLE_FILTERS);
    const [userroleData, setUserRoleData] = useState<UserRole[]>([]);
    const [exportModalOpen, setExportModalOpen] = useState(false);


    const [loading, setLoading] = useState(false);
    const [addloading, setAddLoading] = useState(false);
    const [editloading, setEditLoading] = useState(false);
    const [exportingLoading, setExportingLoading] = useState(false);


    const FetchUsersRoles = async () => {
        await getApi<UsersRoleListResponse>(endPoints.getallUserRoleData(
            {
                page: page + 1,
                page_size: rowsPerPage,
                search: appliedFilters.searchTerm,
            }
        ), {
            setLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch Users Role!",
            additionalFunctions: [
                (res) => {
                    setUserRoleData(res.data);
                    setTotal(res.pagination.total);
                },
            ],
        });
    };

    useEffect(() => {
        FetchUsersRoles();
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



    const handleApplyFilters = useCallback((newFilters: UserRoleFilterState) => {
        setAppliedFilters(newFilters);
        setPage(0);
        setFiltersModalOpen(false);
    }, []);


    const handleAddUserRole = useCallback(() => {
        setSelectedUserRole(null);
        setIsEditing(false);
        setAddEditModalOpen(true);
    }, []);



    const handleEditCamera = useCallback((userole: UserRole) => {
        setSelectedUserRole(userole);
        setIsEditing(true);
        setAddEditModalOpen(true);
    }, []);

    const handleExport = useCallback(
        async (reportType: "excel" | "csv" | "pdf") => {
            setExportingLoading(true); // ✅ start loader

            try {
                const response = await axios.post(
                    `${BaseUrl}${endPoints.exportCameras}`,
                    { report_type: reportType },
                    {
                        ...getAuthHeaders(),
                        responseType: "blob",
                    }
                );

                // ✅ filename from header
                const disposition = response.headers["content-disposition"];
                let fileName = `camera_report.${reportType}`;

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

                showToast("Role exported successfully", "success");
                FetchUsersRoles();
            } catch (error) {
                showToast("Failed to export role", "error");
            } finally {
                setExportingLoading(false); 
            }
        },
        []
    );


    const handleDelete = useCallback(
        async (id: string) => {
            const res = await deleteApi(
                endPoints.deleteUserRole(id),
                {
                    setLoading,
                    useAuth: true,
                    successMsg: "User Role deleted successfully",
                    errorMsg: "Failed to delete user role",
                }
            );

            if (res !== null) {
                FetchUsersRoles();
            }
        },
        []
    );


    const handleSaveUserRole = useCallback(
        async (payload: Partial<CreateUserRolePayload>) => {
            if (isEditing && selectedUserRole) {
                // 🔵 EDIT USER ROLE
                const updatedUserRole = await putApi<UserRole>(
                    `${endPoints.editUserRole(selectedUserRole.id)}`,
                    payload,
                    {
                        setLoading: setEditLoading,
                        useAuth: true,
                        successMsg: "User Role updated successfully",
                        errorMsg: "Failed to update user role",
                    }
                );

                if (updatedUserRole) {
                    setUserRoleData(prev =>
                        prev.map(role =>
                            role.id === selectedUserRole.id ? updatedUserRole : role
                        )
                    );
                    FetchUsersRoles();
                }
            } else {
                // 🟢 ADD USER ROLE
                const newUser = await postApi<UserRole>(
                    endPoints.createUserRole,
                    payload,
                    {
                        setLoading: setAddLoading,
                        useAuth: true,
                        successMsg: "User Role created successfully",
                        errorMsg: "Failed to create user role",
                    }
                );

                if (newUser) {
                    setUserRoleData(prev => [...prev, newUser]);
                }
            }

            setAddEditModalOpen(false);
        },
        [isEditing, selectedUserRole]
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
                                User Role Management
                            </Typography>
                        </Box>
                    </Box>
                    <Button
                        variant="contained"
                        color="primary"
                        startIcon={<Add />}
                        onClick={handleAddUserRole}
                        sx={{ borderRadius: '5px', fontSize: "13px", boxShadow: "none" }}
                    >
                        Add New Role
                    </Button>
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
                    <TableHeaderRole
                        onExport={() => setExportModalOpen(true)}
                        onOpenFilters={handleOpenFilters}
                        appliedFilters={appliedFilters}
                        filteredCount={userroleData.length}
                        totalCount={userroleData.length}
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
                                            "Role Name",
                                            "Permissions",
                                            "Created at",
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
                                    {userroleData.length > 0 ? (
                                        userroleData.map((userrole, index) => (
                                            <UserRoleTableRow
                                                key={userrole.id}
                                                index={index}
                                                page={page}
                                                rowsPerPage={rowsPerPage}
                                                userRole={userrole}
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
                                    )
                                    }
                                </TableBody>
                            </Table>
                        </TableContainer>
                    }

                    {/* Pagination */}
                    <Grid container spacing={2} alignItems="center" sx={{ p: 1 }}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            {/* Summary */}
                            <Typography variant="caption" color="text.secondary">
                                Showing {Math.min(rowsPerPage, userroleData.length - page * rowsPerPage)} of {userroleData.length} users roles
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
            <AddEditUserRoleModal
                open={addEditModalOpen}
                onClose={() => setAddEditModalOpen(false)}
                onSave={handleSaveUserRole}
                userrole={selectedUserRole}
                isEdit={isEditing}
                loading={isEditing ? editloading : addloading}
            />

            <UserRoleFiltersModal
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
        </DashboardLayout>
    );
};

export default UserRoleManagement; 