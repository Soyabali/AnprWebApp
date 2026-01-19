import { Box, CircularProgress, Typography } from '@mui/material'

interface FullPageLoaderProps {
    height?: string | number;
    message?: string;
    size?: number;
    color?: 'primary' | 'secondary' | 'inherit' | 'success' | 'error' | 'info' | 'warning';
}

const FullPageLoader: React.FC<FullPageLoaderProps> = ({
    height = 300,
    message = "Loading...",
    size = 40,
    color = 'primary'
}) => {
    return (
        <Box
            sx={{
                height: typeof height === 'number' ? `${height}px` : height,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "1rem"
            }}
            role="status"
            aria-live="polite"
        >
            <CircularProgress
                size={size}
                color={color}
                aria-label="Loading spinner"
            />
            <Typography
                variant="body1"
                component="p"
                sx={{ color: 'text.secondary' }}
            >
                {message}
            </Typography>
        </Box>
    )
}

export default FullPageLoader