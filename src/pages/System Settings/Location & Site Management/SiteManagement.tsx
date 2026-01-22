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
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Add } from "@mui/icons-material";
import { useCallback, useEffect, useState } from "react";
import { CreateSitePayload, SiteFilterState, SiteLocationdata, SiteResponse } from "./types/locationType";
import { INITIAL_SITE_FILTERS } from "./data/locationData";
import { AddEditSiteModal, SiteFiltersModal } from "../../../components/Modals";
import TableHeaderSite from "./components/TableHeaderSite";
import SiteTableRow from "./components/SiteTableRow";
import { deleteApi, getApi, postApi, putApi } from "../../../Repository/Api";
import endPoints from "../../../Repository/apiConfig";
import CameraTableSkeleton from "../../../components/Skeleton/CameraTableSkeleton";


const SiteManagement = () => {
    const navigate = useNavigate()
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [total, setTotal] = useState<number>(0);
    const [selectedSite, setSelectedSite] = useState<SiteLocationdata | null>(null);
    const [addEditModalOpen, setAddEditModalOpen] = useState<boolean>(false);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [filtersModalOpen, setFiltersModalOpen] = useState<boolean>(false);
    const [appliedFilters, setAppliedFilters] = useState<SiteFilterState>(INITIAL_SITE_FILTERS);
    const [siteData, setSiteData] = useState<SiteLocationdata[]>([]);


    const [loading, setLoading] = useState(false);
    const [addloading, setAddLoading] = useState(false);
    const [editloading, setEditLoading] = useState(false);

    const FetchSites = async () => {
        await getApi<SiteResponse>(endPoints.getallSitesData(
            {
                page: page + 1,
                page_size: rowsPerPage,
                name: appliedFilters.searchTerm,
                location_id: appliedFilters.locationidFilter,
            }
        ), {
            setLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch Site!",
            additionalFunctions: [
                (res) => {
                    setSiteData(res.data);
                    setTotal(res.meta.total);
                },
            ],
        });
    };

    useEffect(() => {
        FetchSites();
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

    const handleApplyFilters = useCallback((newFilters: SiteFilterState) => {
        setAppliedFilters(newFilters);
        setPage(0);
        setFiltersModalOpen(false);
    }, []);


    const handleAddSite = useCallback(() => {
        setSelectedSite(null);
        setIsEditing(false);
        setAddEditModalOpen(true);
    }, []);

    const handleEditSite = useCallback((site: SiteLocationdata) => {
        setSelectedSite(site);
        setIsEditing(true);
        setAddEditModalOpen(true);
    }, []);

    const handleExport = useCallback(() => {
        alert("Export functionality would be implemented here");
    }, []);


    const handleDelete = useCallback(
        async (id: string) => {
            const res = await deleteApi(
                endPoints.deleteSite(id),
                {
                    useAuth: true,
                    successMsg: "Site deleted successfully",
                    errorMsg: "Failed to delete site",
                }
            );

            if (res !== null) {
                FetchSites();
            }
        },
        []
    );



    const handleSaveUserRole = useCallback(
        async (payload: Partial<CreateSitePayload>) => {
            if (isEditing && selectedSite) {
                const updatedSite = await putApi<SiteLocationdata>(
                    `${endPoints.editSite(selectedSite.site.site_id)}`,
                    payload,
                    {
                        setLoading: setEditLoading,
                        useAuth: true,
                        successMsg: "Site created successfully",
                        errorMsg: "Failed to update site",
                    }
                );

                if (updatedSite) {
                    setSiteData(prev =>
                        prev.map(site =>
                            site.site.site_id === selectedSite.site.site_id ? updatedSite : site
                        )
                    );
                    FetchSites();
                }
            } else {
                const newSite = await postApi<SiteLocationdata>(
                    endPoints.createSite,
                    payload,
                    {
                        setLoading: setAddLoading,
                        useAuth: true,
                        successMsg: "Site created successfully",
                        errorMsg: "Failed to create site",
                    }
                );

                if (newSite) {
                    setSiteData(prev => [...prev, newSite]);
                    FetchSites();
                }
            }

            setAddEditModalOpen(false);
        },
        [isEditing, selectedSite]
    );



    const start = page * rowsPerPage + 1;
    const end = Math.min(start + siteData.length - 1, total);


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
                                Site Management
                            </Typography>
                        </Box>
                    </Box>
                    <Button
                        variant="contained"
                        color="primary"
                        startIcon={<Add />}
                        onClick={handleAddSite}
                        sx={{ borderRadius: '5px' }}
                    >
                        Add New site
                    </Button>
                </Box>


                {/* Main Table */}
                <Card sx={{
                    borderRadius: 1,
                    border: "1px solid rgba(0, 119, 255, 0.1)",
                    boxShadow: "0 4px 12px rgba(0, 119, 255, 0.05)",
                    overflow: "hidden"
                }}>
                    {/* Table Header */}
                    <TableHeaderSite
                        onExport={handleExport}
                        onOpenFilters={handleOpenFilters}
                        appliedFilters={appliedFilters}
                        filteredCount={siteData.length}
                        totalCount={siteData.length}
                    />

                    {/* Table */}
                    {loading ?
                        <CameraTableSkeleton rows={rowsPerPage} header={5} />
                        :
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
                                        <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Site Name</TableCell>
                                        <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Location Name</TableCell>
                                        <TableCell sx={{ fontWeight: 600, whiteSpace: "nowrap", p: 1.5 }}>Create at</TableCell>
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
                                    { siteData.length > 0 ? (
                                            siteData.map((site, index) => (
                                                <SiteTableRow
                                                    key={site?.site?.site_id}
                                                    index={index}
                                                    page={page}
                                                    rowsPerPage={rowsPerPage}
                                                    site={site}
                                                    onEditSite={handleEditSite}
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
                                        )
                                    }
                                </TableBody>
                            </Table>
                        </TableContainer>
                    }
                    {/* Pagination */}
                    <TablePagination
                        rowsPerPageOptions={[10, 15, 20]}
                        component="div"
                        count={total}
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
                            Showing {siteData.length === 0 ? 0 : start}–{end} of {total} sites
                        </Typography>
                    </Box>
                </Card>
            </Box>


            {/* Modals */}
            <AddEditSiteModal
                open={addEditModalOpen}
                onClose={() => setAddEditModalOpen(false)}
                onSave={handleSaveUserRole}
                site={selectedSite}
                isEdit={isEditing}
                loading={isEditing ? editloading : addloading}
            />

            <SiteFiltersModal
                open={filtersModalOpen}
                onClose={() => setFiltersModalOpen(false)}
                onApplyFilters={handleApplyFilters}
                initialFilters={appliedFilters}
            />

        </DashboardLayout>
    );
};

export default SiteManagement; 