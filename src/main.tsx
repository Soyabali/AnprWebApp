/** @format */

// import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { CssBaseline } from "@mui/material";
import './index.css'

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

// Remove StrictMode wrapper
root.render(
  <>
    <CssBaseline />
    <App />
  </>
);