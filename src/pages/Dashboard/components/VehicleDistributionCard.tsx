import { Card, Typography, Box } from "@mui/material";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { memo } from "react";
import { VehicleDistributionCardProps } from "../type/dashboard";
import { PieChartSkeleton } from "../../../components/Skeleton/ChartSkeleton";



const cardSx = {
  p: 2,
  borderRadius: '5px',
  height: "100%",
  display: "flex",
  flexDirection: "column",
  background: "#ffffff",
  boxShadow: " rgba(0, 0, 0, 0.24) 0px 3px 8px",
};


const VehicleDistributionCard = ({ vehicleCategory, loading }: VehicleDistributionCardProps) => {

  const total = vehicleCategory.reduce((sum, i) => sum + i.value, 0);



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
            {data.value} vehicles
          </Typography>
        </Box>
      );
    }
    return null;
  };

  return (
    <Card
      sx={cardSx}
    >
      <Typography
        component="h2"
        sx={{
          fontSize: { xs: "0.95rem", sm: "1.05rem", md: "1.1rem" },
          fontWeight: 600,
          color: "text.primary",
          lineHeight: 1.3,
        }}
        mb={2}
      >
        Vehicle Category
      </Typography>

      {/* Responsive Container for Chart */}
      <Box sx={{ height: { xs: 220, sm: 260 }, position: "relative" }}>
        {loading ?
          <PieChartSkeleton /> :
          <>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={vehicleCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius="55%"
                  outerRadius="75%"
                  paddingAngle={2}
                  dataKey="value"
                  labelLine={false}
                >
                  {vehicleCategory.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.color}
                      stroke="#ffffff"
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            {/* Center total count */}
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "none",
              }}
            >
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "1.1rem", sm: "1.3rem" },
                  color: "#1976d2",
                  lineHeight: 1,
                }}
              >
                {total.toLocaleString()}
              </Typography>
              <Typography
                variant="caption"
                fontWeight={600}
                sx={{ color: "black" }}
              >
                Total Distribution
              </Typography>
            </Box>
          </>
        }
      </Box>

      {/* Detailed breakdown */}
      <Box sx={{ mt: { xs: 3, sm: 2 } }}>
        {vehicleCategory.map((item, index) => {
          const percent = (item.value / total) * 100;

          return (
            <Box
              key={index}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1,
                mb: 1,
                p: { xs: 0.75, sm: 1 },
                borderRadius: 1,
                background: "rgba(0,0,0,0.03)",
              }}
            >
              {/* Left */}
              <Box sx={{ display: "flex", alignItems: "center", minWidth: 0 }}>
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    bgcolor: item.color,
                    mr: 1,
                    flexShrink: 0,
                  }}
                />
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    fontSize: {
                      xs: "0.75rem",
                      sm: "0.85rem",
                      md: "0.8rem",
                      lg: "0.9rem",
                    },
                  }}
                >
                  {item.name}
                </Typography>
              </Box>

              {/* Right */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 600, color: item.color }}
                >
                  {item.value.toLocaleString()}
                </Typography>

                <Box
                  sx={{
                    width: { xs: 50, sm: 80 },
                    height: 6,
                    borderRadius: 3,
                    bgcolor: "rgba(0,0,0,0.1)",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      width: `${percent}%`,
                      height: "100%",
                      bgcolor: item.color,
                    }}
                  />
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>

    </Card>
  );
};

export default memo(VehicleDistributionCard);