/** @format */
import plateImage from "../../../assets/Images/plate.jpg";

export const VEHICLE_TYPES = [
    { value: "all", label: "All Types" },
    { value: "4-Wheeler", label: "4-Wheeler" },
    { value: "Two-Wheeler", label: "Two-Wheeler" },
    { value: "Three-Wheeler", label: "Three-Wheeler" },
    { value: "6-Wheeler", label: "6-Wheeler" }
];

export const SAMPLE_QUERY_RECORDS = [
    {
        id: "QR-001",
        registrationNumber: "MH 46 X 9996",
        licensePlateImage: plateImage,
        date: "15 Dec 2024",
        time: "14:30:45",
        siteName: "Main Gate Entry",
        cameraLocation: "Gate Camera 01",
        vehicleType: "4-Wheeler",
    },
    {
        id: "QR-002",
        registrationNumber: "MH 46 X 9996",
        licensePlateImage: plateImage,
        date: "15 Dec 2024",
        time: "14:28:12",
        siteName: "West Parking",
        cameraLocation: "Parking Camera 02",
        vehicleType: "4-Wheeler",
    },
    {
        id: "QR-003",
        registrationNumber: "MH 46 X 9996",
        licensePlateImage: plateImage,
        date: "15 Dec 2024",
        time: "14:25:33",
        siteName: "Main Gate Entry",
        cameraLocation: "Gate Camera 03",
        vehicleType: "4-Wheeler",
    },
    {
        id: "QR-004",
        registrationNumber: "MH 46 X 9996",
        licensePlateImage: plateImage,
        date: "15 Dec 2024",
        time: "14:22:19",
        siteName: "Service Entry",
        cameraLocation: "Service Camera 01",
        vehicleType: "6-Wheeler",
    },
    {
        id: "QR-005",
        registrationNumber: "MH 46 X 9996",
        licensePlateImage: plateImage,
        date: "15 Dec 2024",
        time: "14:20:05",
        siteName: "Main Gate Entry",
        cameraLocation: "Gate Camera 02",
        vehicleType: "4-Wheeler",
    },
    {
        id: "QR-006",
        registrationNumber: "MH 46 X 9996",
        licensePlateImage: plateImage,
        date: "15 Dec 2024",
        time: "14:18:42",
        siteName: "West Parking",
        cameraLocation: "Parking Camera 01",
        vehicleType: "Two-Wheeler",
    },
    {
        id: "QR-007",
        registrationNumber: "MH 46 X 9996",
        licensePlateImage: plateImage,
        date: "14 Dec 2024",
        time: "11:15:27",
        siteName: "Main Gate Entry",
        cameraLocation: "Gate Camera 04",
        vehicleType: "4-Wheeler",
    },
    {
        id: "QR-008",
        registrationNumber: "MH 46 X 9996",
        licensePlateImage: plateImage,
        date: "14 Dec 2024",
        time: "10:12:34",
        siteName: "Service Entry",
        cameraLocation: "Service Camera 02",
        vehicleType: "Three-Wheeler",
    },
    {
        id: "QR-009",
        registrationNumber: "MH 46 X 9996",
        licensePlateImage: plateImage,
        date: "13 Dec 2024",
        time: "16:10:18",
        siteName: "Main Gate Entry",
        cameraLocation: "Gate Camera 01",
        vehicleType: "4-Wheeler",
    },
    {
        id: "QR-010",
        registrationNumber: "MH 46 X 9996",
        licensePlateImage: plateImage,
        date: "13 Dec 2024",
        time: "15:08:52",
        siteName: "West Parking",
        cameraLocation: "Parking Camera 03",
        vehicleType: "4-Wheeler"
    },
    {
        id: "QR-011",
        registrationNumber: "MH 46 X 9996",
        licensePlateImage: plateImage,
        date: "12 Dec 2024",
        time: "09:05:37",
        siteName: "Main Gate Entry",
        cameraLocation: "Gate Camera 02",
        vehicleType: "Two-Wheeler",
    },
    {
        id: "QR-012",
        registrationNumber: "MH 46 X 9996",
        licensePlateImage: plateImage,
        date: "12 Dec 2024",
        time: "08:03:21",
        siteName: "Service Entry",
        cameraLocation: "Service Camera 01",
        vehicleType: "6-Wheeler",
    }
    // ... rest of your records
];

export const INITIAL_FILTER_STATE = {
    searchTerm: "",
    dateRange: "",
    siteFilter: "all",
    locationFilter: "all",
    durationFilter: "all"
};