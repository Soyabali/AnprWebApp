export const VEHICLE_TYPES = [
    { value: "all", label: "All Types" },
    { value: "two-wheeler", label: "Two-Wheeler" },
    { value: "three-Wheeler", label: "Three-Wheeler" },
    { value: "four-Wheeler", label: "Four-Wheeler" },
    { value: "six-Wheeler", label: "Heavy Vehicle" }
];


export interface DeleteConfirmationModalProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    message?: string;
    itemName?: string;
    loading?: boolean;
}


