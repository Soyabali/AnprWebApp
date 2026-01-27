/** @format */

import React from 'react';
import { Box, Button, Grid } from "@mui/material";
import { TableChart, PictureAsPdf, Description } from "@mui/icons-material";

interface ExportSectionProps {
    showExportButtons: boolean;
    onExportExcel: () => void;
    onExportPDF: () => void;
    onExportCSV: () => void;
    generatloading: boolean
}

const ExportSection: React.FC<ExportSectionProps> = ({
    showExportButtons,
    onExportExcel,
    onExportPDF,
    onExportCSV,
    generatloading
}) => {
    if (!showExportButtons) return null;



    return (
        <Box>
            <Grid container spacing={1} flexWrap="wrap">
                <Grid size={{ xs: 12, md: 4 }}>
                    <Button
                        variant="contained"
                        color="success"
                        size="small"
                        onClick={onExportExcel}
                        disabled={generatloading}
                        startIcon={<TableChart />}
                        sx={{
                            width:"100%",
                            background: "linear-gradient(135deg, #00c853 0%, #64dd17 100%)",
                            borderRadius: '5px',
                            height: 30,
                            mb: 1
                        }}
                    >
                        Excel
                    </Button>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Button
                        variant="contained"
                        color="error"
                        size="small"
                        onClick={onExportPDF}
                        disabled={generatloading}
                        startIcon={<PictureAsPdf />}
                        sx={{
                            width:"100%",
                            background: "linear-gradient(135deg, #ff4444 0%, #ff6b6b 100%)",
                            borderRadius: '5px',
                            height: 30,
                        }}
                    >
                        PDF
                    </Button>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Button
                        variant="contained"
                        color="info"
                        size="small"
                        onClick={onExportCSV}
                        disabled={generatloading}
                        startIcon={<Description />}
                        sx={{
                            width:"100%",
                            background: "linear-gradient(135deg, #2196f3 0%, #21cbf3 100%)",
                            borderRadius: '5px',
                            height: 30,
                        }}
                    >
                        CSV
                    </Button>
                </Grid>
            </Grid>
        </Box>
    );
};

export default React.memo(ExportSection);