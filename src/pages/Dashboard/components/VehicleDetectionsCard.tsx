import React, { memo, useMemo } from "react";
import {
  Card,
  Typography,
  Box,
  Stack,
  Select,
  MenuItem,
  FormControl,
} from "@mui/material";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { VehicleDetectionsCardProps } from "../type/dashboard";
import FullPageLoader from "../../../components/FullPageLoader";

type TimeFilter = "today" | "week" | "month" | "year";
type VehicleFilter = "all" | "Two Wheeler" | "Three Wheeler" | "Four Wheeler" | "Heavy Vehicle";



/* ===================== COMPONENT ===================== */
const VehicleDetectionsCard: React.FC<VehicleDetectionsCardProps> = ({
  data,
  appliedFilters,
  onApplyFilters,
  loading
}) => {



  const chartData = useMemo(() => {
    return data.map(item => ({
      ...item,
      "Two Wheeler": item.two_wheeler,
      "Three Wheeler": item.three_wheeler,
      "Four Wheeler": item.four_wheeler,
      "Heavy Vehicle": item.heavy_vehicle,
    }));
  }, [data]);

  const totals = useMemo(() => ({
    Two: data.reduce((sum, item) => sum + item.two_wheeler, 0),
    Three: data.reduce((sum, item) => sum + item.three_wheeler, 0),
    Four: data.reduce((sum, item) => sum + item.four_wheeler, 0),
    Heavy: data.reduce((sum, item) => sum + item.heavy_vehicle, 0),
  }), [data]);

  const totalDetections = totals.Two + totals.Three + totals.Four + totals.Heavy;



  // const peakHour = useMemo(() => {
  //   if (!data.length) {
  //     return { hour: "-", value: 0 };
  //   }

  //   const peak = data.reduce((max, curr) => {
  //     const total =
  //       curr.two_wheeler +
  //       curr.three_wheeler +
  //       curr.four_wheeler +
  //       curr.heavy_vehicle;

  //     const maxTotal =
  //       max.two_wheeler +
  //       max.three_wheeler +
  //       max.four_wheeler +
  //       max.heavy_vehicle;

  //     return total > maxTotal ? curr : max;
  //   });

  //   return {
  //     hour: peak.label,
  //     value:
  //       peak.two_wheeler +
  //       peak.three_wheeler +
  //       peak.four_wheeler +
  //       peak.heavy_vehicle,
  //   };
  // }, [data]);





  /* ===================== TOOLTIP ===================== */
  const CustomTooltip = ({ active, payload, label, appliedFilters }: any) => {
    if (!active || !payload?.length || payload.length === 0) return null;

    if (appliedFilters.vehicleTypeFilter === "all") {
      const total = payload.reduce((sum: number, item: any) => sum + item.value, 0);

      return (
        <Box
          sx={{
            background: "#ffffff",
            border: "1px solid rgba(0, 119, 255, 0.2)",
            borderRadius: '5px',
            p: 1,
            boxShadow: "0 8px 32px rgba(0, 119, 255, 0.1)",
            minWidth: 160,
          }}
        >
          <Typography
            sx={{
              fontSize: 12,
              fontWeight: 600,
              color: "#1976d2",
              mb: 0.75,
            }}>
            {label}
          </Typography>

          {
            payload.map((item: any, index: number) => (
              <Box
                key={index}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 0.8
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: item.color }} />
                  <Typography variant="caption" color="text.secondary">
                    {item.name}:
                  </Typography>
                </Box>
                <Typography variant="caption" fontSize="0.9rem" fontWeight={600}>
                  {item.value}
                </Typography>
              </Box>
            ))
          }

          <Box sx={{ mt: 1, pt: 1, borderTop: '1px solid rgba(0, 0, 0, 0.05)' }}>
            <Typography variant="caption" color="text.secondary">Total:</Typography>
            <Typography variant="caption" fontSize="0.9rem" fontWeight={600} ml={1}>
              {total}
            </Typography>
          </Box>
        </Box >
      );
    } else {
      // Single vehicle selected
      const vehicleName =
        appliedFilters.vehicleTypeFilter === "two_wheeler" ? "Two Wheeler" :
          appliedFilters.vehicleTypeFilter === "three_wheeler" ? "Three Wheeler" :
            appliedFilters.vehicleTypeFilter === "four_wheeler" ? "Four Wheeler" : "Heavy Vehicle";

      const vehicleColor =
        appliedFilters.vehicleTypeFilter === "two_wheeler" ? "#1976d2" :
          appliedFilters.vehicleTypeFilter === "three_wheeler" ? "#2e7d32" :
            appliedFilters.vehicleTypeFilter === "four_wheeler" ? "#ed6c02" : "#d32f2f";

      return (
        <Box
          sx={{
            background: "#ffffff",
            border: "1px solid rgba(0, 119, 255, 0.2)",
            borderRadius: 1,
            p: 2,
            boxShadow: "0 8px 32px rgba(0, 119, 255, 0.1)",
            minWidth: 150,
          }}
        >
          <Typography fontWeight={600} color={vehicleColor} mb={1}>
            {label}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: vehicleColor }} />
            <Typography variant="caption" color="text.secondary">
              {vehicleName}:
            </Typography>
          </Box>

          <Typography variant="h6" fontWeight={700} sx={{ color: vehicleColor }}>
            {payload[0].value}
          </Typography>
        </Box>
      );
    }
  };



  return (
    <Card
      sx={{
        p: 2,
        borderRadius: '5px',
        height: "100%",
        background: "#ffffff",
        display: "flex",
        flexDirection: "column",
        boxShadow: " rgba(0, 0, 0, 0.24) 0px 3px 8px",
      }}
    >
      {/* ---------- HEADER ---------- */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography
          component="h2"
          sx={{
            fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
            fontWeight: 600,
            color: "text.primary",
            lineHeight: 1.3,
          }}
        >
          Vehicle Detection
        </Typography>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          alignItems={{ xs: "stretch", sm: "center" }}
        >
          <FormControl size="small" fullWidth sx={{ minWidth: { sm: 140 } }}>
            <Select
              value={appliedFilters.vehicleTypeFilter}
              onChange={(e) =>
                onApplyFilters({
                  ...appliedFilters,
                  vehicleTypeFilter: e.target.value as VehicleFilter,
                })
              }
              sx={{ borderRadius: '5px', height: "30px" }}
            >
              <MenuItem value="all">All Vehicles</MenuItem>
              <MenuItem value="two_wheeler">Two Wheeler</MenuItem>
              <MenuItem value="three_wheeler">Three Wheeler</MenuItem>
              <MenuItem value="four_wheeler">Four Wheeler</MenuItem>
              <MenuItem value="heavy_vehicle">Heavy Vehicle</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" fullWidth sx={{ minWidth: { sm: 120 } }}>
            <Select
              value={appliedFilters.timeFilter}
              onChange={(e) =>
                onApplyFilters({
                  ...appliedFilters,
                  timeFilter: e.target.value as TimeFilter,
                })
              }
              sx={{ borderRadius: '5px', height: "30px" }}
            >
              <MenuItem value="today">Today</MenuItem>
              <MenuItem value="week">This Week</MenuItem>
              <MenuItem value="month">This Month</MenuItem>
              <MenuItem value="year">This Year</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Stack>

      {/* ---------- CHART ---------- */}
      <Box sx={{ flex: 1, height: { xs: 220, sm: 260 } }}>
        {loading ?
          <FullPageLoader />
          :
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorCar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1976d2" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#1976d2" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorBike" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2e7d32" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#2e7d32" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorTruck" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ed6c02" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#ed6c02" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorBus" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d32f2f" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#d32f2f" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 0, 0, 0.05)" vertical={false} />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11 }}
              />
              <Tooltip
                content={(props) => (
                  <CustomTooltip
                    {...props}
                    appliedFilters={appliedFilters}
                  />
                )}
              />


              {/* Show stacked areas for "All Vehicles" */}
              {appliedFilters.vehicleTypeFilter === "all" ? (
                <>
                  <Area
                    type="monotone"
                    dataKey="Two Wheeler"
                    stackId="1"
                    stroke="#1976d2"
                    fill="url(#colorCar)"
                    strokeWidth={1}
                  />
                  <Area
                    type="monotone"
                    dataKey="Three Wheeler"
                    stackId="1"
                    stroke="#2e7d32"
                    fill="url(#colorBike)"
                    strokeWidth={1}
                  />
                  <Area
                    type="monotone"
                    dataKey="Four Wheeler"
                    stackId="1"
                    stroke="#ed6c02"
                    fill="url(#colorTruck)"
                    strokeWidth={1}
                  />
                  <Area
                    type="monotone"
                    dataKey="Heavy Vehicle"
                    stackId="1"
                    stroke="#d32f2f"
                    fill="url(#colorBus)"
                    strokeWidth={1}
                  />
                </>
              ) : (
                // Show single area for selected vehicle type
                <>
                  {appliedFilters.vehicleTypeFilter === "two_wheeler" && (
                    <Area
                      type="monotone"
                      dataKey="Two Wheeler"
                      stroke="#1976d2"
                      fill="url(#colorCar)"
                      strokeWidth={2}
                    />
                  )}
                  {appliedFilters.vehicleTypeFilter === "three_wheeler" && (
                    <Area
                      type="monotone"
                      dataKey="Three Wheeler"
                      stroke="#2e7d32"
                      fill="url(#colorBike)"
                      strokeWidth={2}
                    />
                  )}
                  {appliedFilters.vehicleTypeFilter === "four_wheeler" && (
                    <Area
                      type="monotone"
                      dataKey="Four Wheeler"
                      stroke="#ed6c02"
                      fill="url(#colorTruck)"
                      strokeWidth={2}
                    />
                  )}
                  {appliedFilters.vehicleTypeFilter === "heavy_vehicle" && (
                    <Area
                      type="monotone"
                      dataKey="Heavy Vehicle"
                      stroke="#d32f2f"
                      fill="url(#colorBus)"
                      strokeWidth={2}
                    />
                  )}
                </>
              )}
            </AreaChart>
          </ResponsiveContainer>
        }
      </Box>

      {/* ---------- BOTTOM SUMMARY STRIP ---------- */}
      <Box
        sx={{
          mt: 2,
          pt: 1,
          borderTop: "1px solid rgba(0,0,0,0.08)",
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          spacing={1}
        >
          {/* Peak Hour */}
          {/* <Box>
            <Typography variant="caption"
              sx={{
                fontWeight: "500",
                fontSize: {
                  xs: "0.75rem",
                  sm: "0.875rem",
                  md: "0.9rem",
                  lg: "0.5rem"
                },
                color: '#000'
              }}>
              Peak Detection
            </Typography>
            <Typography fontWeight={700} fontSize="1rem" color="#1976d2">
              {peakHour.hour} ({peakHour.value})
            </Typography>
          </Box> */}

          {/* Total */}
          <Box>
            <Typography variant="caption"
              sx={{
                fontWeight: 500,
                fontSize: '0.8rem',
                color: '#000',
                display: "block",
              }}
            >
              Total Detections
            </Typography>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: {
                  xs: "0.95rem",
                  sm: "1.1rem",
                  md: "1.1rem",
                },
                color: '#1976d2',
                fontVariantNumeric: "tabular-nums",
                whiteSpace: "nowrap",
              }}
            >
              {totalDetections.toLocaleString()}
            </Typography>
          </Box>

          {/* Two Wheeler */}
          <Box>
            <Typography variant="caption"
              sx={{
                fontWeight: 500,
                fontSize: '0.8rem',
                color: '#000',
                display: "block",
              }}
            >
              Two Wheeler
            </Typography>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: {
                  xs: "0.95rem",
                  sm: "1.1rem",
                  md: "1.1rem",
                },
                color: '#1976d2',
                fontVariantNumeric: "tabular-nums",
                whiteSpace: "nowrap",
              }}
            >
              {totals.Two.toLocaleString()}
            </Typography>
          </Box>

          {/* Three Wheeler */}
          <Box>
            <Typography variant="caption"
              sx={{
                fontWeight: 500,
                fontSize: '0.8rem',
                color: '#000',
                display: "block",
              }}>
              Three Wheeler
            </Typography>
            <Typography sx={{
              fontWeight: 700,
              fontSize: {
                xs: "0.95rem",
                sm: "1.1rem",
                md: "1.1rem",
              },
              color: '#2e7d32',
              fontVariantNumeric: "tabular-nums",
              whiteSpace: "nowrap",
            }}>
              {totals.Three.toLocaleString()}
            </Typography>
          </Box>

          {/* Four Wheeler */}
          <Box>
            <Typography variant="caption"
              sx={{
                fontWeight: 500,
                fontSize: '0.8rem',
                color: '#000',
                display: "block",
              }}
            >
              Four Wheeler
            </Typography>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: {
                  xs: "0.95rem",
                  sm: "1.1rem",
                  md: "1.1rem",
                },
                color: '#ed6c02',
                fontVariantNumeric: "tabular-nums",
                whiteSpace: "nowrap",
              }}
            >
              {totals.Four.toLocaleString()}
            </Typography>
          </Box>

          {/* Heavy Vehicle */}
          <Box>
            <Typography variant="caption"
              sx={{
                fontWeight: 500,
                fontSize: '0.8rem',
                color: '#000',
                display: "block",
              }}>
              Heavy Vehicle
            </Typography>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: {
                  xs: "0.95rem",
                  sm: "1.1rem",
                  md: "1.1rem",
                },
                color: '#d32f2f',
                fontVariantNumeric: "tabular-nums",
                whiteSpace: "nowrap",
              }}>
              {totals.Heavy.toLocaleString()}
            </Typography>
          </Box>
        </Stack>
      </Box>

    </Card>
  );
};


export default memo(VehicleDetectionsCard);