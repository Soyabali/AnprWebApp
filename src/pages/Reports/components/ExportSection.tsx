/** @format */

import React from 'react';
import { Box, Stack, Button } from "@mui/material";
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
            <Stack direction="row" spacing={1} justifyContent="flex-end" flexWrap="wrap">
                <Button
                    variant="contained"
                    color="success"
                    size="small"
                    onClick={onExportExcel}
                    disabled={generatloading} 
                    startIcon={<TableChart />}
                    sx={{
                        background: "linear-gradient(135deg, #00c853 0%, #64dd17 100%)",
                        borderRadius: '5px',
                        height: 40,
                        mb: 1
                    }}
                >
                    Export Excel
                </Button>
                <Button
                    variant="contained"
                    color="error"
                    size="small"
                    onClick={onExportPDF}
                    disabled={generatloading} 
                    startIcon={<PictureAsPdf />}
                    sx={{
                        background: "linear-gradient(135deg, #ff4444 0%, #ff6b6b 100%)",
                        borderRadius: '5px',
                        height: 40,
                        mb: 1
                    }}
                >
                    Export PDF
                </Button>
                <Button
                    variant="contained"
                    color="info"
                    size="small"
                    onClick={onExportCSV}
                    disabled={generatloading} 
                    startIcon={<Description />}
                    sx={{
                        background: "linear-gradient(135deg, #2196f3 0%, #21cbf3 100%)",
                        borderRadius: '5px',
                        height: 40,
                        mb: 1
                    }}
                >
                    Export CSV
                </Button>
            </Stack>
        </Box>
    );
};

export default React.memo(ExportSection);