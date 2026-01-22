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



  const peakHour = useMemo(() => {
    if (!data.length) {
      return { hour: "-", value: 0 };
    }

    const peak = data.reduce((max, curr) => {
      const total =
        curr.two_wheeler +
        curr.three_wheeler +
        curr.four_wheeler +
        curr.heavy_vehicle;

      const maxTotal =
        max.two_wheeler +
        max.three_wheeler +
        max.four_wheeler +
        max.heavy_vehicle;

      return total > maxTotal ? curr : max;
    });

    return {
      hour: peak.label,
      value:
        peak.two_wheeler +
        peak.three_wheeler +
        peak.four_wheeler +
        peak.heavy_vehicle,
    };
  }, [data]);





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
            borderRadius: 1,
            p: 2,
            boxShadow: "0 8px 32px rgba(0, 119, 255, 0.1)",
            minWidth: 180,
          }}
        >
          <Typography fontWeight={600} color="#0077ff" mb={1}>
            {label}
          </Typography>

          {payload.map((item: any, index: number) => (
            <Box
              key={index}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 0.5
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: item.color }} />
                <Typography variant="caption" color="text.secondary">
                  {item.name}:
                </Typography>
              </Box>
              <Typography variant="caption" fontWeight={600}>
                {item.value}
              </Typography>
            </Box>
          ))}

          <Box sx={{ mt: 1, pt: 1, borderTop: '1px solid rgba(0, 0, 0, 0.05)' }}>
            <Typography variant="caption" color="text.secondary">Total:</Typography>
            <Typography variant="caption" fontWeight={600} ml={1}>
              {total}
            </Typography>
          </Box>
        </Box>
      );
    } else {
      // Single vehicle selected
      const vehicleName =
        appliedFilters.vehicleTypeFilter === "two_wheeler" ? "Two Wheeler" :
          appliedFilters.vehicleTypeFilter === "three_wheeler" ? "Three Wheeler" :
            appliedFilters.vehicleTypeFilter === "four_wheeler" ? "Four Wheeler" : "Heavy Vehicle";

      const vehicleColor =
        appliedFilters.vehicleTypeFilter === "two_wheeler" ? "#0077ff" :
          appliedFilters.vehicleTypeFilter === "three_wheeler" ? "#ff4081" :
            appliedFilters.vehicleTypeFilter === "four_wheeler" ? "#2e7d32" : "#f57c00";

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
        borderRadius: 0,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        border: "1px solid rgba(0, 119, 255, 0.1)",
      }}
    >
      {/* ---------- HEADER ---------- */}
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
        <Typography variant="h6" fontWeight={600}>
          Vehicle Detection
        </Typography>

        <Stack direction="row" spacing={1}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <Select
              value={appliedFilters.vehicleTypeFilter}
              onChange={(e) =>
                onApplyFilters({
                  ...appliedFilters,
                  vehicleTypeFilter: e.target.value as VehicleFilter,
                })
              }
              sx={{ borderRadius: '5px' }}
            >
              <MenuItem value="all">All Vehicles</MenuItem>
              <MenuItem value="two_wheeler">Two Wheeler</MenuItem>
              <MenuItem value="three_wheeler">Three Wheeler</MenuItem>
              <MenuItem value="four_wheeler">Four Wheeler</MenuItem>
              <MenuItem value="heavy_vehicle">Heavy Vehicle</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 120 }}>
            <Select
              value={appliedFilters.timeFilter}
              onChange={(e) =>
                onApplyFilters({
                  ...appliedFilters,
                  timeFilter: e.target.value as TimeFilter,
                })
              }
              sx={{ borderRadius: '5px' }}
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
      <Box sx={{ flex: 1, height: 250 }}>
        {loading ?
          <FullPageLoader />
          :
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorCar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0077ff" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#0077ff" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorBike" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff4081" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#ff4081" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorTruck" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2e7d32" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#2e7d32" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorBus" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f57c00" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#f57c00" stopOpacity={0} />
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
                    stroke="#0077ff"
                    fill="url(#colorCar)"
                    strokeWidth={1}
                  />
                  <Area
                    type="monotone"
                    dataKey="Three Wheeler"
                    stackId="1"
                    stroke="#ff4081"
                    fill="url(#colorBike)"
                    strokeWidth={1}
                  />
                  <Area
                    type="monotone"
                    dataKey="Four Wheeler"
                    stackId="1"
                    stroke="#2e7d32"
                    fill="url(#colorTruck)"
                    strokeWidth={1}
                  />
                  <Area
                    type="monotone"
                    dataKey="Heavy Vehicle"
                    stackId="1"
                    stroke="#f57c00"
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
                      stroke="#0077ff"
                      fill="url(#colorCar)"
                      strokeWidth={2}
                    />
                  )}
                  {appliedFilters.vehicleTypeFilter === "three_wheeler" && (
                    <Area
                      type="monotone"
                      dataKey="Three Wheeler"
                      stroke="#ff4081"
                      fill="url(#colorBike)"
                      strokeWidth={2}
                    />
                  )}
                  {appliedFilters.vehicleTypeFilter === "four_wheeler" && (
                    <Area
                      type="monotone"
                      dataKey="Four Wheeler"
                      stroke="#2e7d32"
                      fill="url(#colorTruck)"
                      strokeWidth={2}
                    />
                  )}
                  {appliedFilters.vehicleTypeFilter === "heavy_vehicle" && (
                    <Area
                      type="monotone"
                      dataKey="Heavy Vehicle"
                      stroke="#f57c00"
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
          pt: 2,
          borderTop: "1px solid rgba(0,0,0,0.08)",
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          spacing={3}
          sx={{ textAlign: "center" }}
        >
          {/* Peak Hour */}
          <Box>
            <Typography variant="caption" color="text.secondary">
              Peak Detection
            </Typography>
            <Typography  fontWeight={700} fontSize="1.2rem" color="#0077ff">
              {peakHour.hour} ({peakHour.value})
            </Typography>
          </Box>

          {/* Total */}
          <Box>
            <Typography variant="caption" color="text.secondary">
              Total Detections
            </Typography>
            <Typography variant="h4" fontWeight={800} color="#0077ff">
              {totalDetections.toLocaleString()}
            </Typography>
          </Box>

          {/* Two Wheeler */}
          <Box>
            <Typography variant="caption" color="text.secondary">
              Two Wheeler
            </Typography>
            <Typography variant="h5" fontWeight={700} color="#0077ff">
              {totals.Two.toLocaleString()}
            </Typography>
          </Box>

          {/* Three Wheeler */}
          <Box>
            <Typography variant="caption" color="text.secondary">
              Three Wheeler
            </Typography>
            <Typography variant="h5" fontWeight={700} color="#ff4081">
              {totals.Three.toLocaleString()}
            </Typography>
          </Box>

          {/* Four Wheeler */}
          <Box>
            <Typography variant="caption" color="text.secondary">
              Four Wheeler
            </Typography>
            <Typography variant="h5" fontWeight={800} color="#2e7d32">
              {totals.Four.toLocaleString()}
            </Typography>
          </Box>

          {/* Heavy Vehicle */}
          <Box>
            <Typography variant="caption" color="text.secondary">
              Heavy Vehicle
            </Typography>
            <Typography variant="h5" fontWeight={800} color="#f57c00">
              {totals.Heavy.toLocaleString()}
            </Typography>
          </Box>
        </Stack>
      </Box>

    </Card>
  );
};


export default memo(VehicleDetectionsCard);