import React, { memo, useMemo, useState } from "react";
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

type TimeFilter = "today" | "week" | "month" | "year";
type VehicleFilter = "all" | "Two Wheeler" | "Three Wheeler" | "Four Wheeler" | "Heavy Vehicle";

interface DetectionRecord {
  hour: string;
  Two: number;
  Three: number;
  Four: number;
  Heavy: number;
}

/* ===================== MOCK DATA ===================== */
const TODAY_DATA: DetectionRecord[] = [
  { hour: "00:00", Two: 40, Three: 20, Four: 10, Heavy: 5 },
  { hour: "02:00", Two: 30, Three: 15, Four: 8, Heavy: 4 },
  { hour: "04:00", Two: 20, Three: 10, Four: 5, Heavy: 3 },
  { hour: "06:00", Two: 80, Three: 40, Four: 20, Heavy: 10 },
  { hour: "08:00", Two: 220, Three: 110, Four: 55, Heavy: 28 },
  { hour: "10:00", Two: 190, Three: 95, Four: 48, Heavy: 24 },
  { hour: "12:00", Two: 210, Three: 105, Four: 53, Heavy: 26 },
  { hour: "14:00", Two: 200, Three: 100, Four: 50, Heavy: 25 },
  { hour: "16:00", Two: 280, Three: 140, Four: 70, Heavy: 35 },
  { hour: "18:00", Two: 250, Three: 125, Four: 63, Heavy: 31 },
  { hour: "20:00", Two: 120, Three: 60, Four: 30, Heavy: 15 },
  { hour: "22:00", Two: 50, Three: 25, Four: 13, Heavy: 6 },
];

const WEEK_DATA: DetectionRecord[] = [
  { hour: "Mon", Two: 1200, Three: 600, Four: 350, Heavy: 180 },
  { hour: "Tue", Two: 1350, Three: 680, Four: 390, Heavy: 200 },
  { hour: "Wed", Two: 1500, Three: 720, Four: 420, Heavy: 220 },
  { hour: "Thu", Two: 1700, Three: 850, Four: 480, Heavy: 260 },
  { hour: "Fri", Two: 1900, Three: 900, Four: 520, Heavy: 300 },
  { hour: "Sat", Two: 1600, Three: 780, Four: 460, Heavy: 240 },
  { hour: "Sun", Two: 1400, Three: 700, Four: 410, Heavy: 210 },
];

const MONTH_DATA: DetectionRecord[] = [
  { hour: "Week 1", Two: 5200, Three: 2600, Four: 1400, Heavy: 720 },
  { hour: "Week 2", Two: 5800, Three: 2900, Four: 1550, Heavy: 780 },
  { hour: "Week 3", Two: 6100, Three: 3050, Four: 1650, Heavy: 820 },
  { hour: "Week 4", Two: 6400, Three: 3200, Four: 1700, Heavy: 860 },
];


const YEAR_DATA: DetectionRecord[] = [
  { hour: "Jan", Two: 21000, Three: 10500, Four: 5600, Heavy: 2800 },
  { hour: "Feb", Two: 19500, Three: 9800, Four: 5300, Heavy: 2600 },
  { hour: "Mar", Two: 22500, Three: 11200, Four: 5900, Heavy: 3000 },
  { hour: "Apr", Two: 24000, Three: 12000, Four: 6300, Heavy: 3200 },
  { hour: "May", Two: 26000, Three: 13000, Four: 6800, Heavy: 3500 },
  { hour: "Jun", Two: 25000, Three: 12500, Four: 6600, Heavy: 3400 },
  { hour: "Jul", Two: 27000, Three: 13500, Four: 7100, Heavy: 3700 },
  { hour: "Aug", Two: 26500, Three: 13200, Four: 7000, Heavy: 3600 },
  { hour: "Sep", Two: 25500, Three: 12800, Four: 6800, Heavy: 3500 },
  { hour: "Oct", Two: 28000, Three: 14000, Four: 7500, Heavy: 3900 },
  { hour: "Nov", Two: 29500, Three: 14800, Four: 7800, Heavy: 4100 },
  { hour: "Dec", Two: 31000, Three: 15500, Four: 8200, Heavy: 4300 },
];


/* ===================== COMPONENT ===================== */
const VehicleDetectionsCard: React.FC = () => {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("today");
  const [vehicleFilter, setVehicleFilter] = useState<VehicleFilter>("all");

  /* ===================== DATA PROCESSING ===================== */
  const activeData = useMemo(() => {
    if (timeFilter === "week") return WEEK_DATA;
    if (timeFilter === "month") return MONTH_DATA;
    if (timeFilter === "year") return YEAR_DATA;
    return TODAY_DATA;
  }, [timeFilter]);

  const chartData = useMemo(() => {
    return activeData.map(item => ({
      ...item,
      "Two Wheeler": item.Two,
      "Three Wheeler": item.Three,
      "Four Wheeler": item.Four,
      "Heavy Vehicle": item.Heavy,
    }));
  }, [activeData]);

  const totals = useMemo(() => ({
    Two: activeData.reduce((sum, item) => sum + item.Two, 0),
    Three: activeData.reduce((sum, item) => sum + item.Three, 0),
    Four: activeData.reduce((sum, item) => sum + item.Four, 0),
    Heavy: activeData.reduce((sum, item) => sum + item.Heavy, 0),
  }), [activeData]);

  const totalDetections = totals.Two + totals.Three + totals.Four + totals.Heavy;



  const peakHour = useMemo(() => {
    const peak = activeData.reduce((max, curr) => {
      const total = curr.Two + curr.Three + curr.Four + curr.Heavy;
      const maxTotal = max.Two + max.Three + max.Four + max.Heavy;
      return total > maxTotal ? curr : max;
    }, activeData[0]);

    return {
      hour: peak.hour,
      value: peak.Two + peak.Three + peak.Four + peak.Heavy,
    };
  }, [activeData]);


  /* ===================== TOOLTIP ===================== */
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;

    if (vehicleFilter === "all") {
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
        vehicleFilter === "Two Wheeler" ? "Two Wheeler" :
          vehicleFilter === "Three Wheeler" ? "Three Wheeler" :
            vehicleFilter === "Four Wheeler" ? "Four Wheeler" : "Heavy Vehicle";

      const vehicleColor =
        vehicleFilter === "Two Wheeler" ? "#0077ff" :
          vehicleFilter === "Three Wheeler" ? "#ff4081" :
            vehicleFilter === "Four Wheeler" ? "#00ff88" : "#ff9800";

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
              value={vehicleFilter}
              onChange={e => setVehicleFilter(e.target.value as VehicleFilter)}
              sx={{ borderRadius: '5px' }}
            >
              <MenuItem value="all">All Vehicles</MenuItem>
              <MenuItem value="Two Wheeler">Two Wheeler</MenuItem>
              <MenuItem value="Three Wheeler">Three Wheeler</MenuItem>
              <MenuItem value="Four Wheeler">Four Wheeler</MenuItem>
              <MenuItem value="Heavy Vehicle">Heavy Vehicle</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 120 }}>
            <Select
              value={timeFilter}
              onChange={e => setTimeFilter(e.target.value as TimeFilter)}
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
                <stop offset="5%" stopColor="#00ff88" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#00ff88" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorBus" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ff9800" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#ff9800" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 0, 0, 0.05)" vertical={false} />
            <XAxis
              dataKey="hour"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11 }}
            />
            <Tooltip content={<CustomTooltip />} />

            {/* Show stacked areas for "All Vehicles" */}
            {vehicleFilter === "all" ? (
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
                  stroke="#00ff88"
                  fill="url(#colorTruck)"
                  strokeWidth={1}
                />
                <Area
                  type="monotone"
                  dataKey="Heavy Vehicle"
                  stackId="1"
                  stroke="#ff9800"
                  fill="url(#colorBus)"
                  strokeWidth={1}
                />
              </>
            ) : (
              // Show single area for selected vehicle type
              <>
                {vehicleFilter === "Two Wheeler" && (
                  <Area
                    type="monotone"
                    dataKey="Two Wheeler"
                    stroke="#0077ff"
                    fill="url(#colorCar)"
                    strokeWidth={2}
                  />
                )}
                {vehicleFilter === "Three Wheeler" && (
                  <Area
                    type="monotone"
                    dataKey="Three Wheeler"
                    stroke="#ff4081"
                    fill="url(#colorBike)"
                    strokeWidth={2}
                  />
                )}
                {vehicleFilter === "Four Wheeler" && (
                  <Area
                    type="monotone"
                    dataKey="Four Wheeler"
                    stroke="#00ff88"
                    fill="url(#colorTruck)"
                    strokeWidth={2}
                  />
                )}
                {vehicleFilter === "Heavy Vehicle" && (
                  <Area
                    type="monotone"
                    dataKey="Heavy Vehicle"
                    stroke="#ff9800"
                    fill="url(#colorBus)"
                    strokeWidth={2}
                  />
                )}
              </>
            )}
          </AreaChart>
        </ResponsiveContainer>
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
              Peak Detection Hour
            </Typography>
            <Typography fontWeight={700} color="#0077ff">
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
            <Typography fontWeight={700} color="#0077ff">
              {totals.Two.toLocaleString()}
            </Typography>
          </Box>

          {/* Three Wheeler */}
          <Box>
            <Typography variant="caption" color="text.secondary">
              Three Wheeler
            </Typography>
            <Typography fontWeight={700} color="#ff4081">
              {totals.Three.toLocaleString()}
            </Typography>
          </Box>

          {/* Four Wheeler */}
          <Box>
            <Typography variant="caption" color="text.secondary">
              Four Wheeler
            </Typography>
            <Typography fontWeight={700} color="#00ff88">
              {totals.Four.toLocaleString()}
            </Typography>
          </Box>

          {/* Heavy Vehicle */}
          <Box>
            <Typography variant="caption" color="text.secondary">
              Heavy Vehicle
            </Typography>
            <Typography fontWeight={700} color="#ff9800">
              {totals.Heavy.toLocaleString()}
            </Typography>
          </Box>
        </Stack>
      </Box>

    </Card>
  );
};


export default memo(VehicleDetectionsCard);