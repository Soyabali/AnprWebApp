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
    IconButton,
    Paper,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Add } from "@mui/icons-material";
import { useCallback, useEffect, useState } from "react";
import TableHeader from "./components/TableHeader";
import { INITIAL_PROJECT_FILTERS } from "./data/projectData";
import { AddEditProjectModal, ExportCameraModal, ProjectFiltersModal } from "../../../components/Modals";
import { deleteApi, getApi, postApi, putApi } from "../../../Repository/Api";
import endPoints from "../../../Repository/apiConfig";
import CameraTableSkeleton from "../../../components/Skeleton/CameraTableSkeleton";
import { BaseUrl, getAuthHeaders } from "../../../components/BaseURl/BaseUrl";
import axios from "axios";
import { showToast } from "../../../components/common/toastService";
import { CreateProjectPayload, projectdata, ProjectFilterState, projectResponse } from "./types/ProjectType";
import ProjectTableRow from "./components/ProjectTableRow";
import CustomPagination from "../../../components/Pagination/CustomPagination";


const ProjectManagement = () => {
    const navigate = useNavigate()
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [total, setTotal] = useState<number>(0);
    const [selectedProject, setSelectedProject] = useState<projectdata | null>(null);
    const [addEditModalOpen, setAddEditModalOpen] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<ProjectFilterState>(INITIAL_PROJECT_FILTERS);
    const [projectData, setProjectData] = useState<projectdata[]>([]);
    const [exportModalOpen, setExportModalOpen] = useState(false);


    const [loading, setLoading] = useState(false);
    const [addloading, setAddLoading] = useState(false);
    const [editloading, setEditLoading] = useState(false);
    const [exportingLoading, setExportingLoading] = useState(false);


    const FetchProject = async () => {
        await getApi<projectResponse>(endPoints.getallProjectData(
            {
                page: page + 1,
                page_size: rowsPerPage,
                search: appliedFilters.searchTerm,
            }
        ), {
            setLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch Project!",
            additionalFunctions: [
                (res) => {
                    setProjectData(res.data);
                    setTotal(res.meta.total);
                },
            ],
        });
    };

    useEffect(() => {
        FetchProject();
    }, [page, rowsPerPage, appliedFilters]);



    const handleOpenFilters = useCallback(() => {
        setFiltersModalOpen(true);
    }, []);

    const handleApplyFilters = useCallback((newFilters: ProjectFilterState) => {
        setAppliedFilters(newFilters);
        setPage(0);
        setFiltersModalOpen(false);
    }, [setAppliedFilters, setPage]);


    const handleAddProject = useCallback(() => {
        setSelectedProject(null);
        setIsEditing(false);
        setAddEditModalOpen(true);
    }, []);


    const handleEditProject = useCallback((project: projectdata) => {
        setSelectedProject(project);
        setIsEditing(true);
        setAddEditModalOpen(true);
    }, []);


    const handleDelete = useCallback(
        async (id: string) => {
            const res = await deleteApi(
                endPoints.deleteProject(id),
                {
                    useAuth: true,
                    successMsg: "Project deleted successfully",
                    errorMsg: "Failed to delete project",
                }
            );

            if (res !== null) {
                FetchProject();
            }
        },
        []
    );


    const handleSaveProject = useCallback(
        async (payload: Partial<CreateProjectPayload>) => {
            if (isEditing && selectedProject) {
                const updatedProject = await putApi<projectdata>(
                    `${endPoints.editProject(selectedProject.id)}`,
                    payload,
                    {
                        setLoading: setEditLoading,
                        useAuth: true,
                        successMsg: "Project updated successfully",
                        errorMsg: "Failed to update project",
                    }
                );

                if (updatedProject) {
                    setProjectData(prev =>
                        prev.map(project =>
                            project.id === selectedProject.id ? updatedProject : project
                        )
                    );
                    FetchProject();
                }
            } else {
                const newProject = await postApi<projectdata>(
                    endPoints.createProject,
                    payload,
                    {
                        setLoading: setAddLoading,
                        useAuth: true,
                        successMsg: "Project created successfully",
                        errorMsg: "Failed to create project",
                    }
                );

                if (newProject) {
                    setProjectData(prev => [...prev, newProject]);
                    FetchProject();
                }
            }

            setAddEditModalOpen(false);
        },
        [isEditing, selectedProject]
    );


    const handleExport = useCallback(
        async (reportType: "excel" | "csv" | "pdf") => {
            setExportingLoading(true); // ✅ start loader

            try {
                const response = await axios.get(
                    `${BaseUrl}${endPoints.exportProject(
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
                let fileName = `project_report.${reportType === "excel" ? "xlsx" : reportType}`;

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

                showToast("Project exported successfully", "success");
                FetchProject();
            } catch (error) {
                showToast("Failed to export project", "error");
            } finally {
                setExportingLoading(false);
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
                                Project Management
                            </Typography>
                        </Box>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<Add />}
                            onClick={handleAddProject}
                            sx={{ borderRadius: '5px', fontSize: "13px", boxShadow: "none" }}
                        >
                            Add New Project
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
                        filteredCount={projectData.length}
                        totalCount={projectData.length}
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
                                            "Project Name",
                                            "Create at",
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
                                    {projectData.length > 0 ? (
                                        projectData.map((project, index) => (
                                            <ProjectTableRow
                                                key={project.id}
                                                index={index}
                                                page={page}
                                                rowsPerPage={rowsPerPage}
                                                project={project}
                                                onEditProject={handleEditProject}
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
                    <CustomPagination
                        page={page}
                        rowsPerPage={rowsPerPage}
                        total={total}
                        onPageChange={(newPage) => setPage(newPage)}
                        onRowsPerPageChange={(newRows) => {
                            setRowsPerPage(newRows);
                            setPage(0);
                        }}
                    />
                </Card>
            </Box>


            {/* Modals */}
            <AddEditProjectModal
                open={addEditModalOpen}
                onClose={() => setAddEditModalOpen(false)}
                onSave={handleSaveProject}
                project={selectedProject}
                isEdit={isEditing}
                loading={isEditing ? editloading : addloading}
            />

            <ProjectFiltersModal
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

export default ProjectManagement;