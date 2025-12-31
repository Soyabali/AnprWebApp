/** @format */

import { Camera } from '../types/camera';

export const SAMPLE_CAMERA_DATA: Camera[] = [
    {
        id: "CAM-001",
        location: "Main Entrance",
        site: "HQ-001",
        status: "Online",
        fps: 30,
        ipAddress: "192.168.1.101",
        model: "AXIS P3364-LVE",
        streamUrl: "rtsp://192.168.1.101:554/stream",
        username: "admin",
        password: "password123",
        port: 554,
        protocol: "RTSP",
    },
    {
        id: "CAM-002",
        location: "Secondary Entrance",
        site: "HQ-001",
        status: "Offline",
        fps: 25,
        ipAddress: "192.168.1.102",
        model: "Hikvision DS-2CD2143",
        streamUrl: "rtsp://192.168.1.102:554/stream",
        username: "admin",
        password: "admin@123",
        port: 554,
        protocol: "RTSP",
    },
    {
        id: "CAM-003",
        location: "Basement Parking",
        site: "HQ-002",
        status: "Online",
        fps: 25,
        ipAddress: "192.168.1.103",
        model: "CP-UNC-TA41",
        streamUrl: "rtsp://192.168.1.103:554/stream",
        username: "cpadmin",
        password: "cp@secure",
        port: 554,
        protocol: "RTSP",
    },
    {
        id: "CAM-004",
        location: "Reception Lobby",
        site: "HQ-002",
        status: "Warning",
        fps: 30,
        ipAddress: "192.168.1.104",
        model: "Dahua IPC-HFW2431",

        streamUrl: "rtsp://192.168.1.104:554/stream",
        username: "dahua",
        password: "dahua@123",
        port: 554,
        protocol: "RTSP",
    },
    {
        id: "CAM-005",
        location: "Warehouse Gate",
        site: "WH-001",
        status: "Maintenance",
        fps: 20,
        ipAddress: "192.168.1.105",
        model: "UNV IPC2124",
        streamUrl: "rtsp://192.168.1.105:554/stream",
        username: "unv",
        password: "unv@123",
        port: 554,
        protocol: "RTSP",
    },
    {
        id: "CAM-006",
        location: "Backside Road",
        site: "WH-001",
        status: "Online",
        fps: 30,
        ipAddress: "192.168.1.106",
        model: "AXIS M2026-LE",
        streamUrl: "rtsp://192.168.1.106:554/stream",
        username: "axis",
        password: "axis@123",
        port: 554,
        protocol: "RTSP",
    },
    {
        id: "CAM-007",
        location: "Vehicle Exit",
        site: "HQ-003",
        status: "Offline",
     
        fps: 25,
       
        ipAddress: "192.168.1.107",
        model: "Hikvision DS-2CD2085",
        streamUrl: "rtsp://192.168.1.107:554/stream",
        username: "hikadmin",
        password: "hik@123",
        port: 554,
        protocol: "RTSP",
      
    },
    {
        id: "CAM-008",
      
        location: "Public Road",
        site: "CITY-001",
        status: "Online",
  
        fps: 25,
        ipAddress: "192.168.1.108",
        model: "ANPR PRO-X",
        streamUrl: "rtsp://192.168.1.108:554/stream",
        username: "anpr",
        password: "anpr@secure",
        port: 554,
        protocol: "RTSP",
   
    },
];


export const INITIAL_CAMERA_FILTERS = {
    searchTerm: "",
    statusFilter: "all",
    siteFilter: "all",
    locationFilter: "all"
};