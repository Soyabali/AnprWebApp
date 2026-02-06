import { memo } from "react";
import {
    Box,
    Typography,
    IconButton,
    Button,
    Select,
    MenuItem,
    FormControl,
    Divider,
    useTheme,
    useMediaQuery
} from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";

interface CustomPaginationProps {
    page: number;
    rowsPerPage: number;
    total: number;
    onPageChange: (page: number) => void;
    onRowsPerPageChange: (rows: number) => void;
}

const CustomPagination: React.FC<CustomPaginationProps> = ({
    page,
    rowsPerPage,
    total,
    onPageChange,
    onRowsPerPageChange,
}) => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));

    const generatePageNumbers = () => {
        const pages: (number | string)[] = [];

        // Always show first page
        pages.push(0);

        // Show second page if exists
        if (totalPages > 1) {
            pages.push(1);
        }

        // LEFT dots
        if (page > 3) {
            pages.push("...");
        }

        // Current page (middle)
        if (page > 1 && page < totalPages - 1) {
            pages.push(page);
        }

        // RIGHT dots
        if (page < totalPages - 4) {
            pages.push("...");
        }

        // Always show last page (if different)
        if (totalPages > 2) {
            pages.push(totalPages - 1);
        }

        // Remove duplicates (VERY IMPORTANT)
        return [...new Set(pages)];
    };


    const pages = generatePageNumbers();

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                py: 2.5,
                px: isMobile ? 1 : 0,
                backgroundColor: "rgba(249, 250, 251, 0.8)",
                borderTop: "1px solid",
                borderColor: "divider",
                flexWrap: "wrap",
                gap: 2,
                backdropFilter: "blur(4px)",
            }}
        >
            {/* Rows per page selector */}
            <Box sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                flexShrink: 0,
            }}>
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontWeight: 500 }}
                >
                    Rows per page:
                </Typography>
                <FormControl size="small" sx={{ minWidth: 80 }}>
                    <Select
                        value={rowsPerPage}
                        onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
                        sx={{
                            backgroundColor: "white",
                            border: "1px solid",
                            borderColor: "divider",
                            borderRadius: '5px',
                            "& .MuiSelect-select": {
                                py: 0.7,
                                px: 1,
                            }
                        }}
                    >
                        {[10, 15, 20].map((n) => (
                            <MenuItem
                                key={n}
                                value={n}
                                sx={{
                                    fontSize: "0.875rem",
                                    py: 0.75
                                }}
                            >
                                {n}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
            </Box>

            {/* Divider for better visual separation */}
            {!isMobile && (
                <Divider
                    orientation="vertical"
                    flexItem
                    sx={{
                        height: 32,
                        borderColor: "divider"
                    }}
                />
            )}

            {/* Page navigation controls */}
            <Box sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                flex: 1,
                justifyContent: isMobile ? "center" : "flex-start",
            }}>
                <IconButton
                    size="small"
                    onClick={() => onPageChange(page - 1)}
                    disabled={page === 0}
                    sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 1,
                        "&:hover": {
                            backgroundColor: "action.hover",
                        },
                        "&.Mui-disabled": {
                            borderColor: "action.disabledBackground",
                            color: "action.disabled"
                        }
                    }}
                >
                    <ChevronLeft fontSize="small" />
                </IconButton>

                {pages.map((p, i) =>
                    p === "..." ? (
                        <Box
                            key={i}
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: 32,
                                height: 32
                            }}
                        >
                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                …
                            </Typography>
                        </Box>
                    ) : (
                        <Button
                            key={i}
                            size="small"
                            variant={page === p ? "contained" : "outlined"}
                            onClick={() => onPageChange(p as number)}
                            sx={{
                                minWidth: 32,
                                width: 32,
                                height: 32,
                                borderRadius: 1,
                                fontSize: "0.8125rem",
                                fontWeight: page === p ? 600 : 400,
                                backgroundColor: page === p ? "primary.main" : "transparent",
                                borderColor: page === p ? "primary.main" : "divider",
                                color: page === p ? "primary.contrastText" : "text.primary",
                                "&:hover": {
                                    backgroundColor: page === p ? "primary.dark" : "action.hover",
                                    borderColor: page === p ? "primary.dark" : "text.secondary"
                                }
                            }}
                        >
                            {(p as number) + 1}
                        </Button>
                    )
                )}

                <IconButton
                    size="small"
                    onClick={() => onPageChange(page + 1)}
                    disabled={page === totalPages - 1}
                    sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: 1,
                        "&:hover": {
                            backgroundColor: "action.hover",
                        },
                        "&.Mui-disabled": {
                            borderColor: "action.disabledBackground",
                            color: "action.disabled"
                        }
                    }}
                >
                    <ChevronRight fontSize="small" />
                </IconButton>
            </Box>

            {/* Info section */}
            <Box sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                flexShrink: 0
            }}>
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        fontWeight: 500,
                        whiteSpace: 'nowrap'
                    }}
                >
                    Page <Typography
                        component="span"
                        variant="body2"
                        sx={{
                            fontWeight: 600,
                            color: "text.primary"
                        }}
                    >
                        {page + 1}
                    </Typography> of {totalPages}
                </Typography>

                {!isMobile && (
                    <>
                        <Divider
                            orientation="vertical"
                            flexItem
                            sx={{
                                height: 32,
                                borderColor: "divider",
                                mx: 0
                            }}
                        />
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ fontWeight: 500 }}
                        >
                            Total: <Typography
                                component="span"
                                variant="body2"
                                sx={{
                                    fontWeight: 600,
                                    color: "text.primary"
                                }}
                            >
                                {total}
                            </Typography>
                        </Typography>
                    </>
                )}
            </Box>
        </Box>
    );
};

export default memo(CustomPagination);