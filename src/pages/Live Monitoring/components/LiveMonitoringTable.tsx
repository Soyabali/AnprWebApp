/** @format */

import { useCallback, useState } from "react";
import {
  Box,
  Typography,
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper
} from "@mui/material";
import { CalendarToday, AccessTime, LocationOn } from "@mui/icons-material";
import plateImage from "../../../assets/Images/plate.jpg";

// Define TypeScript interfaces
interface Detection {
  id: string;
  registrationNumber: string;
  licensePlateImage: string;
  date: string;
  time: string;
  siteName: string;
  vehicleType: string;
}

const LiveMonitoringTable = () => {
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);

  const detectionData: Detection[] = [
    {
      id: "DET-001",
      registrationNumber: "MH 46 X 9996",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "14:30:45",
      siteName: "Main Gate Entry",
      vehicleType: "4-Wheeler",
    },
    {
      id: "DET-002",
      registrationNumber: "DL 8C AB 1234",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "14:28:12",
      siteName: "West Parking",
      vehicleType: "4-Wheeler",
    },
    {
      id: "DET-003",
      registrationNumber: "HR 26 BR 4567",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "14:25:33",
      siteName: "Main Gate Entry",
      vehicleType: "4-Wheeler",
    },
    {
      id: "DET-004",
      registrationNumber: "RJ 14 GH 7890",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "14:22:19",
      siteName: "Service Entry",
      vehicleType: "6-Wheeler",
    },
    {
      id: "DET-005",
      registrationNumber: "UP 16 YZ 1111",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "14:20:05",
      siteName: "Main Gate Entry",
      vehicleType: "4-Wheeler",
    },
    {
      id: "DET-006",
      registrationNumber: "GJ 01 AA 9999",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "14:18:42",
      siteName: "West Parking",
      vehicleType: "Two-Wheeler",
    },
    {
      id: "DET-007",
      registrationNumber: "KA 05 MN 8888",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "14:15:27",
      siteName: "Main Gate Entry",
      vehicleType: "4-Wheeler",
    },
    {
      id: "DET-008",
      registrationNumber: "TN 09 PQ 7777",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "14:12:34",
      siteName: "Service Entry",
      vehicleType: "Three-Wheeler",
    },
    {
      id: "DET-009",
      registrationNumber: "MP 23 CD 6666",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "14:10:18",
      siteName: "Main Gate Entry",
      vehicleType: "4-Wheeler",
    },
    {
      id: "DET-010",
      registrationNumber: "BR 28 EF 5555",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "14:08:52",
      siteName: "West Parking",
      vehicleType: "4-Wheeler",
    },
    {
      id: "DET-011",
      registrationNumber: "WB 04 KL 4444",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "14:05:37",
      siteName: "Main Gate Entry",
      vehicleType: "Two-Wheeler",
    },
    {
      id: "DET-012",
      registrationNumber: "AP 39 IJ 3333",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "14:03:21",
      siteName: "Service Entry",
      vehicleType: "6-Wheeler",
    },

    // -----------------------------
    // ⭐ 13 NEW ENTRIES ADDED BELOW
    // -----------------------------

    {
      id: "DET-013",
      registrationNumber: "CH 01 BB 2222",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "14:01:12",
      siteName: "East Lane",
      vehicleType: "4-Wheeler",
    },
    {
      id: "DET-014",
      registrationNumber: "JK 10 GH 9090",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "13:59:45",
      siteName: "Main Gate Entry",
      vehicleType: "Two-Wheeler",
    },
    {
      id: "DET-015",
      registrationNumber: "PB 65 QW 8484",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "13:57:32",
      siteName: "West Parking",
      vehicleType: "4-Wheeler",
    },
    {
      id: "DET-016",
      registrationNumber: "OD 02 ZX 4545",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "13:55:18",
      siteName: "Service Entry",
      vehicleType: "Three-Wheeler",
    },
    {
      id: "DET-017",
      registrationNumber: "AS 01 TG 3232",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "13:52:00",
      siteName: "Main Gate Entry",
      vehicleType: "4-Wheeler",
    },
    {
      id: "DET-018",
      registrationNumber: "CG 04 LM 7878",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "13:49:14",
      siteName: "West Parking",
      vehicleType: "Two-Wheeler",
    },
    {
      id: "DET-019",
      registrationNumber: "TR 07 OP 6767",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "13:47:05",
      siteName: "Service Entry",
      vehicleType: "Three-Wheeler",
    },
    {
      id: "DET-020",
      registrationNumber: "DN 08 UV 5554",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "13:44:52",
      siteName: "Main Gate Entry",
      vehicleType: "4-Wheeler",
    },
    {
      id: "DET-021",
      registrationNumber: "DD 09 XY 3434",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "13:41:11",
      siteName: "East Lane",
      vehicleType: "6-Wheeler",
    },
    {
      id: "DET-022",
      registrationNumber: "LD 03 RT 9292",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "13:38:40",
      siteName: "West Parking",
      vehicleType: "4-Wheeler",
    },
    {
      id: "DET-023",
      registrationNumber: "AN 01 FG 1919",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "13:36:55",
      siteName: "Service Entry",
      vehicleType: "Two-Wheeler",
    },
    {
      id: "DET-024",
      registrationNumber: "SK 04 PL 5050",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "13:34:12",
      siteName: "Main Gate Entry",
      vehicleType: "4-Wheeler",
    },
    {
      id: "DET-025",
      registrationNumber: "ML 05 MN 2828",
      licensePlateImage: plateImage,
      date: "15 Dec 2024",
      time: "13:32:48",
      siteName: "East Lane",
      vehicleType: "Three-Wheeler",
    }
  ];


     const handleChangePage = useCallback(
         (_: unknown, newPage: number) => {
             setPage(newPage);
         },
         []
     );

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Card sx={{
      p: 2,
      borderRadius: 0,
      height: "100%",
      display: "flex",
      flexDirection: "column",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
      border: "1px solid rgba(0, 119, 255, 0.1)"
    }}>
      {/* Header with summary counts */}
      <Box sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: 1,
        flexWrap: 'wrap',
        gap: 1
      }}>
        <Box>
          <Typography variant="h6" fontWeight={600}>
            Live Detections
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Real-time vehicle monitoring data
          </Typography>
        </Box>
        {/* <Box
          sx={{
            background: "linear-gradient(135deg, #0077ff, #00b7ff)",
            color: "white",
            px: 2,
            py: 0.8,
            borderRadius: 2,
            fontWeight: 600,
            fontSize: "0.9rem",
            boxShadow: "0 3px 8px rgba(0,0,0,0.15)"
          }}
        >
          Total: {detectionData.length}
        </Box> */}

      </Box>

      <TableContainer
        component={Paper}
        variant="outlined"
        sx={{
          border: '1px solid rgba(0, 119, 255, 0.2)',
          borderRadius: 1,
          '& .MuiTable-root': {
            borderCollapse: 'collapse',
            borderRadius: 0
          }
        }}
      >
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
              <TableCell sx={{
                fontWeight: 600,
                whiteSpace: "nowrap",
                p: 1,
              }}>
                Sr No.
              </TableCell>
              <TableCell sx={{
                fontWeight: 600,
                whiteSpace: "nowrap",
                p: 1,
              }}>
                Registration Number
              </TableCell>
              <TableCell sx={{
                fontWeight: 600,
                whiteSpace: "nowrap",
                p: 1,
              }}>
                License Plate Image
              </TableCell>
              <TableCell sx={{
                fontWeight: 600,
                whiteSpace: "nowrap",
                p: 1,
              }}>
                Captured Date & Time
              </TableCell>
              <TableCell sx={{
                fontWeight: 600,
                whiteSpace: "nowrap",
                p: 1,
              }}>
                Site Name
              </TableCell>
              <TableCell sx={{
                fontWeight: 600,
                whiteSpace: "nowrap",
                p: 1,
              }}>
                Location Name
              </TableCell>
              <TableCell sx={{
                fontWeight: 600,
                whiteSpace: "nowrap",
                p: 1
              }}>
                Vehicle Type
              </TableCell>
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
            {detectionData
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((detection, index) => (
                <TableRow
                  key={detection.id}
                  hover
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(0, 119, 255, 0.02)'
                    }
                  }}
                >
                  <TableCell sx={{
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    p: 1.2,
                  }}>
                    {page * rowsPerPage + index + 1}
                  </TableCell>

                  <TableCell sx={{
                    whiteSpace: "nowrap",
                    p: 1.5,
                  }}>
                    <Typography variant="body2" fontWeight={700}
                      sx={{
                        color: "#1a237e",
                        letterSpacing: 0.5
                      }}>
                      {detection.registrationNumber}
                    </Typography>
                  </TableCell>

                  <TableCell sx={{
                    p: 1,
                  }}>
                    <Box
                      sx={{
                        width: '100%',
                        height: { xs: 36, sm: 50 },
                        borderRadius: 0,
                        overflow: "hidden",
                        position: "relative",
                        border: '1px solid rgba(0, 119, 255, 0.2)',
                      }}
                    >
                      <Box
                        component="img"
                        src={detection.licensePlateImage}
                        alt="License Plate"
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "fill",
                          objectPosition: "center"
                        }}
                      />
                    </Box>
                  </TableCell>

                  <TableCell sx={{
                    whiteSpace: "nowrap",
                    p: 1,
                  }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                        <CalendarToday sx={{ fontSize: 12, mr: 0.5, color: '#666' }} />
                        <Typography variant="body2" fontWeight={500}>
                          {detection.date}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <AccessTime sx={{ fontSize: 12, mr: 0.5, color: '#666' }} />
                        <Typography variant="body2" color="text.secondary">
                          {detection.time}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>

                  <TableCell sx={{
                    whiteSpace: "nowrap",
                    p: 1,
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <LocationOn sx={{ fontSize: 14, mr: 0.5, color: '#ff4444' }} />
                      <Typography variant="body2" fontWeight={500}>
                        {detection.siteName}
                      </Typography>
                    </Box>
                  </TableCell>

                  <TableCell sx={{
                    whiteSpace: "nowrap",
                    p: 1,
                  }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <LocationOn sx={{ fontSize: 14, mr: 0.5, color: '#ff4444' }} />
                      <Typography variant="body2" fontWeight={500}>
                        {detection.siteName}
                      </Typography>
                    </Box>
                  </TableCell>

                  <TableCell sx={{
                    whiteSpace: "nowrap",
                    p: 1
                  }}>
                    {detection.vehicleType}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[10, 15, 20]}
        component="div"
        count={detectionData.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{
          '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
            fontSize: '0.875rem'
          }
        }}
      />
    </Card>
  );
};

export default LiveMonitoringTable;