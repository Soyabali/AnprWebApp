/** @format */
import { memo } from "react";
import { Box, Typography, Card } from "@mui/material";
import img from "../../../assets/Images/dummyfram.jpg";

/* 🔹 Static styles (not recreated on render) */
const cardSx = {
  p: 2,
  borderRadius: 0,
  height: "100%",
  display: "flex",
  flexDirection: "column",
};

const feedContainerSx = {
  height: 410,
  borderRadius: 1,
  position: "relative",
  overflow: "hidden",
  background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
};

const imageSx = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "fill", // ✅ correct for camera feeds
  objectPosition: "center",
};

const overlaySx = {
  position: "absolute",
  bottom: 20,
  right: 20,
  zIndex: 2,
  background: "rgba(0, 255, 136, 0.2)",
  border: "1px solid rgba(0, 255, 136, 0.5)",
  borderRadius: 0,
  p: 1.5,
  backdropFilter: "blur(10px)",
};
const LiveCameraFeed = () => {
  return (
    <Card sx={cardSx}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 1,
        }}
      >
        <Typography variant="h6" fontWeight={600}>
          {/* <CameraAlt sx={{ mr: 1, verticalAlign: "middle", color: "#0077ff" }} /> */}
          RealTime Snapshot
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Updated 2 min ago
        </Typography>
      </Box>
      <Box
        sx={feedContainerSx}
      >
        {/* Camera Image */}
        <Box
          component="img"
          src={img}
          alt="Camera Feed"
          sx={imageSx}
        />
        {/* Detection Overlay */}
        <Box
          sx={overlaySx}
        >
          <Typography variant="caption" fontWeight={600} color="#00ff88">
            🚗 MH 46 X 9996
          </Typography>
          <Typography
            variant="caption"
            color="rgba(255, 255, 255, 0.8)"
            sx={{ display: "block" }}
          >
            Detected 15s ago
          </Typography>
        </Box>
      </Box>
    </Card>
  );
};

export default memo(LiveCameraFeed);