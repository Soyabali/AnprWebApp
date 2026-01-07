import { Card, Typography, Box } from "@mui/material";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { memo } from "react";



// --------------------
interface VehicleDataItem {
  name: string;
  value: number;
  color: string;
  [key: string]: string | number; // ✅ REQUIRED for Recharts
}


// --------------------
// Static Data
// --------------------
const vehicleData: VehicleDataItem[] = [
  { name: "Two Wheeler", value: 25, color: "#ff4081" },
  { name: "Three Wheeler", value: 20, color: "#0077ff" },
  { name: "Four Wheeler", value: 20, color: "#00ff88" },
  { name: "Heavy Vehicle", value: 20, color: "#ff9800" },
];

const totalVehicles = vehicleData.reduce(
  (sum, item) => sum + item.value,
  0
);

const cardSx = {
  p: 2,
  borderRadius: 0,
  height: "100%",
  display: "flex",
  flexDirection: "column",
  background: "#ffffff",
  border: "1px solid rgba(0, 119, 255, 0.1)",
  boxShadow: "0 4px 12px rgba(0, 119, 255, 0.05)",
  transition: "all 0.3s ease",
  "&:hover": {
    boxShadow: "0 8px 24px rgba(0, 119, 255, 0.1)",
  },
};


const VehicleDistributionCard = () => {
  // Real chart data
  // const vehicleData = [
  //   { name: "Two Wheelar", value: 25, color: "#ff4081" },
  //   { name: "Three Wheelar", value: 20, color: "#0077ff" },
  //   { name: "Four Wheelar", value: 20, color: "#00ff88" },
  //   { name: "Six Wheelar", value: 20, color: "#ff9800" },
  // ];

  // const totalVehicles = vehicleData.reduce((sum, item) => sum + item.value, 0);

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <Box
          sx={{
            background: "#fff",
            border: "1px solid rgba(0, 119, 255, 0.2)",
            borderRadius: 0,
            p: 1,
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          }}
        >
          <Typography variant="body2" fontWeight={600} color={data.color}>
            {data.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {data.value}% ({((data.value / totalVehicles) * totalVehicles).toFixed(0)} vehicles)
          </Typography>
        </Box>
      );
    }
    return null;
  };

  // Custom legend
  const renderLegend = (props: any) => {
    const { payload } = props;
    return (
      <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 1, mt: 2 }}>
        {payload.map((entry: any, index: number) => (
          <Box
            key={`legend-${index}`}
            sx={{
              display: "flex",
              alignItems: "center",
              px: 1.5,
              py: 0.5,
              borderRadius: 20,
              background: `${entry.color}10`,
              border: `1px solid ${entry.color}30`,
            }}
          >
            <Box
              sx={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: entry.color,
                mr: 1,
              }}
            />
            <Typography variant="caption" fontWeight={500}>
              {entry.value}
            </Typography>
          </Box>
        ))}
      </Box>
    );
  };

  return (
    <Card
      sx={cardSx}
    >
      <Typography variant="h6" fontWeight={600} mb={1}>
        Vehicle Category
      </Typography>

      {/* Responsive Container for Chart */}
      <Box sx={{ height: 200, position: "relative", }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={vehicleData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
              labelLine={false}
            //   label={({ name, percent }) => `${name}: ${(10 * 100).toFixed(0)}%`}
            >
              {vehicleData.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={entry.color}
                  stroke="#ffffff"
                  strokeWidth={2}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              content={renderLegend}
              verticalAlign="bottom"
              height={40}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center total count */}
        <Box
          sx={{
            position: "absolute",
            top: "40%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            pointerEvents: "none",
          }}
        >
          <Typography variant="h5" fontWeight={700} color="#0077ff">
            {totalVehicles}%
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Total Distribution
          </Typography>
        </Box>
      </Box>

      {/* Detailed breakdown */}
      <Box sx={{
        mt: {
          xs: 10,   // small screens
          sm: 4,   // tablets
          md: 2,   // laptops
          lg: 2,   // large screens
        }
      }}>
        {vehicleData.map((item, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 1.5,
              p: 1,
              borderRadius: 2,
              background: "rgba(0, 0, 0, 0.02)",
              transition: "all 0.2s ease",
              "&:hover": {
                background: "rgba(0, 119, 255, 0.05)",
                transform: "translateX(4px)",
              },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", flex: 1 }}>
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  background: item.color,
                  borderRadius: "50%",
                  mr: 1.5,
                  boxShadow: `0 2px 4px ${item.color}40`,
                }}
              />
              <Typography variant="body2" fontWeight={500}>
                {item.name}
              </Typography>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Typography variant="body2" fontWeight={600} color={item.color}>
                {item.value}
              </Typography>
              <Box
                sx={{
                  width: 80,
                  height: 6,
                  borderRadius: 3,
                  background: "rgba(0, 0, 0, 0.1)",
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    width: `${item.value}%`,
                    height: "100%",
                    background: item.color,
                    borderRadius: 3,
                  }}
                />
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Card>
  );
};

export default memo(VehicleDistributionCard);