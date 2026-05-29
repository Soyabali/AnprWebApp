/** @format */

import { useState, useCallback } from "react";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import {
    Box,
    Typography,
    Card,
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    IconButton,
    Paper,
} from "@mui/material";
import {
    SmartToy,
    Refresh,
} from "@mui/icons-material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";

// Components
import AlgorithmTableRow from "./components/AlgorithmTableRow";

// Types
import {
    AIAlgorithm,
    AlgorithmFilterState,
    INITIAL_ALGORITHM_FILTERS,
} from "./types/algorithmTypes";
import TableHeader from "./components/TableHeader";
import CustomPagination from "../../../components/Pagination/CustomPagination";
import { AIAlgorithmFiltersModal } from "../../../components/Modals";

// Mock data - Replace with actual API calls
const MOCK_ALGORITHMS: AIAlgorithm[] = [
    {
        algorithm_id: "ALG-001",
        name: "ANPR Engine",
        description: "Automatic Number Plate Recognition using deep learning",
        category: "anpr",
        status: "active",
        version: "2.5.1",
        accuracy: 97.8,
        last_updated: "2026-03-10T10:30:00Z",
        is_enabled: true,
        configuration: {
            confidence_threshold: 0.85,
            processing_fps: 30,
            gpu_enabled: true,
            model_path: "/models/anpr_v2.5.1",
        },
    },
    {
        algorithm_id: "ALG-002",
        name: "Speed Violation Detector",
        description: "Detects vehicles exceeding speed limits",
        category: "violation",
        status: "active",
        version: "1.8.0",
        accuracy: 94.2,
        last_updated: "2026-03-08T14:20:00Z",
        is_enabled: true,
        configuration: {
            confidence_threshold: 0.80,
            processing_fps: 25,
            gpu_enabled: true,
        },
    },
    {
        algorithm_id: "ALG-003",
        name: "Red Light Violation",
        description: "Detects red light violations at intersections",
        category: "violation",
        status: "active",
        version: "1.5.2",
        accuracy: 96.5,
        last_updated: "2026-03-05T09:15:00Z",
        is_enabled: false,
        configuration: {
            confidence_threshold: 0.90,
            processing_fps: 30,
            gpu_enabled: true,
        },
    },
    {
        algorithm_id: "ALG-004",
        name: "Vehicle Type Classifier",
        description: "Classifies vehicles into categories (Two Wheeler, Four Wheeler, etc.)",
        category: "classification",
        status: "active",
        version: "3.1.0",
        accuracy: 95.3,
        last_updated: "2026-03-09T16:45:00Z",
        is_enabled: true,
        configuration: {
            confidence_threshold: 0.75,
            processing_fps: 30,
            gpu_enabled: true,
        },
    },
    {
        algorithm_id: "ALG-005",
        name: "Wrong Way Detection",
        description: "Detects vehicles traveling in wrong direction",
        category: "violation",
        status: "maintenance",
        version: "1.2.0",
        accuracy: 89.7,
        last_updated: "2026-03-01T11:00:00Z",
        is_enabled: false,
        configuration: {
            confidence_threshold: 0.85,
            processing_fps: 20,
            gpu_enabled: false,
        },
    },
    {
        algorithm_id: "ALG-006",
        name: "Vehicle Color Recognition",
        description: "Identifies vehicle color for enhanced tracking",
        category: "classification",
        status: "active",
        version: "2.0.1",
        accuracy: 91.2,
        last_updated: "2026-03-07T13:30:00Z",
        is_enabled: true,
        configuration: {
            confidence_threshold: 0.70,
            processing_fps: 25,
            gpu_enabled: true,
        },
    },
    {
        algorithm_id: "ALG-007",
        name: "Helmet Detection",
        description: "Detects two-wheeler riders without helmets",
        category: "violation",
        status: "inactive",
        version: "1.0.0",
        accuracy: 87.5,
        last_updated: "2026-02-28T10:00:00Z",
        is_enabled: false,
        configuration: {
            confidence_threshold: 0.80,
            processing_fps: 20,
            gpu_enabled: false,
        },
    },
];


const AIAlgorithmManagement = () => {
    const navigate = useNavigate();

    // State
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    // const [total, setTotal] = useState<number>(0);
    const [algorithms, setAlgorithms] = useState<AIAlgorithm[]>(MOCK_ALGORITHMS);
    // const [filters, setFilters] = useState<AlgorithmFilterState>(INITIAL_ALGORITHM_FILTERS);
    // const [configModalOpen, setConfigModalOpen] = useState(false);
    // const [selectedAlgorithm, setSelectedAlgorithm] = useState<AIAlgorithm | null>(null);
    const [loading, setLoading] = useState(false);
    const [toggleLoading, setToggleLoading] = useState(false);
    // const [exportModalOpen, setExportModalOpen] = useState(false);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<AlgorithmFilterState>(INITIAL_ALGORITHM_FILTERS);

    // Filter algorithms
    const filteredAlgorithms = algorithms.filter((algo) => {
        const matchesSearch =
            appliedFilters.searchTerm === "" ||
            algo.name.toLowerCase().includes(appliedFilters.searchTerm.toLowerCase()) ||
            algo.description.toLowerCase().includes(appliedFilters.searchTerm.toLowerCase());

        const matchesCategory =
            appliedFilters.categoryFilter === "all" ||
            algo.category === appliedFilters.categoryFilter;

        const matchesStatus =
            appliedFilters.statusFilter === "all" ||
            algo.status === appliedFilters.statusFilter;


        return matchesSearch && matchesCategory && matchesStatus;
    });

    const handleOpenFilters = useCallback(() => {
        setFiltersModalOpen(true);
    }, []);

    // Handlers
    const handleToggleStatus = useCallback(async (algorithm: AIAlgorithm) => {
        setToggleLoading(true);
        // Simulate API call
        setTimeout(() => {
            setAlgorithms((prev) =>
                prev.map((a) =>
                    a.algorithm_id === algorithm.algorithm_id
                        ? { ...a, is_enabled: !a.is_enabled }
                        : a
                )
            );
            setToggleLoading(false);
        }, 500);
    }, []);

    const handleConfigure = useCallback((algorithm: AIAlgorithm) => {
        console.log("Configure", algorithm);
    }, []);

    const handleRefresh = useCallback(() => {
        setLoading(true);
        setTimeout(() => {
            setAlgorithms(MOCK_ALGORITHMS);
            setLoading(false);
        }, 500);
    }, []);


    const handleApplyFilters = useCallback((newFilters: AlgorithmFilterState) => {
        setAppliedFilters(newFilters);
        setPage(0);
        setFiltersModalOpen(false);
    }, [setAppliedFilters, setPage]);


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
                            <Typography
                                component="h2"
                                sx={{
                                    fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
                                    fontWeight: 600,
                                    color: "text.primary",
                                    lineHeight: 1.3,
                                }}
                            >
                                AI Algorithm Management
                            </Typography>
                        </Box>
                    </Box>
                    <IconButton
                        onClick={handleRefresh}
                        disabled={loading}
                        sx={{
                            background: "rgba(0, 119, 255, 0.1)",
                            "&:hover": { background: "rgba(0, 119, 255, 0.2)" },
                        }}
                    >
                        <Refresh sx={{ fontSize: "20px" }} />
                    </IconButton>
                </Box>

                {/* Main Card */}
                <Card
                    sx={{
                        p: 1,
                        borderRadius: "5px",
                        height: "100%",
                        background: "#ffffff",
                        display: "flex",
                        flexDirection: "column",
                        boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px",
                    }}
                >

                    <TableHeader
                        onExport={() => console.log("Export")}
                        onOpenFilters={handleOpenFilters}
                        appliedFilters={appliedFilters}
                        filteredCount={algorithms?.length}
                        totalCount={algorithms?.length}
                    />

                    {/* Table */}
                    <TableContainer
                        component={Paper}
                        variant="outlined"
                        sx={{
                            border: "1px solid rgba(0, 119, 255, 0.2)",
                            borderRadius: 1,
                            "& .MuiTable-root": {
                                borderCollapse: "collapse",
                                borderRadius: 0,
                            },
                        }}
                    >
                        <Table size="small">
                            <TableHead
                                sx={{
                                    background: "linear-gradient(135deg, #0077ff10 0%, #00b7ff10 100%)",
                                    borderBottom: "1px solid rgba(0,0,0,0.08)",
                                    "& .MuiTableCell-root": {
                                        fontWeight: 600,
                                        fontSize: { xs: 12, sm: 13 },
                                        color: "black",
                                        px: { xs: 1, sm: 1.2 },
                                        py: { xs: 0.75, sm: 1 },
                                        whiteSpace: { xs: "nowrap", sm: "nowrap" },
                                    },
                                }}
                            >
                                <TableRow>
                                    {[
                                        "Sr No.",
                                        "Algorithm",
                                        "Category",
                                        "Status",
                                        "Enabled",
                                    ].map((label) => (
                                        <TableCell
                                            key={label}
                                            align={["Enabled", "Actions"].includes(label) ? "center" : "left"}
                                        >
                                            {label}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody
                                sx={{
                                    "& .MuiTableCell-root": {
                                        borderBottom: "1px solid rgba(0, 119, 255, 0.15)",
                                        px: { xs: 1, sm: 1.2 },
                                        py: { xs: 0.75, sm: 1 },
                                        fontSize: { xs: 12, sm: 13 },
                                        whiteSpace: { xs: "nowrap", sm: "nowrap" },
                                    },
                                }}
                            >
                                {filteredAlgorithms.length > 0 ? (
                                    filteredAlgorithms.map((algorithm, index) => (
                                        <AlgorithmTableRow
                                            key={algorithm.algorithm_id}
                                            algorithm={algorithm}
                                            index={index}
                                            page={0}
                                            rowsPerPage={10}
                                            onToggleStatus={handleToggleStatus}
                                            onConfigure={handleConfigure}
                                            toggleLoading={toggleLoading}
                                        />
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell
                                            colSpan={7}
                                            align="center"
                                            sx={{ py: 6, borderRight: "none" }}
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
                                                <SmartToy sx={{ fontSize: 48, opacity: 0.5 }} />
                                                <Typography variant="h6" fontWeight={600}>
                                                    No algorithms found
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
                    <CustomPagination
                        page={page}
                        rowsPerPage={rowsPerPage}
                        total={filteredAlgorithms.length}
                        onPageChange={(newPage) => setPage(newPage)}
                        onRowsPerPageChange={(newRows) => {
                            setRowsPerPage(newRows);
                            setPage(0);
                        }}
                    />
                </Card>
            </Box>
            <AIAlgorithmFiltersModal
                open={filtersModalOpen}
                onClose={() => setFiltersModalOpen(false)}
                onApplyFilters={handleApplyFilters}
                initialFilters={appliedFilters}
            />
        </DashboardLayout>
    );
};

export default AIAlgorithmManagement;
