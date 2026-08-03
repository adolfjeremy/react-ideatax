import { Chip } from "@mui/material";

export default function StatusChip({ publishedAt }) {
    const isPublished = !publishedAt || new Date(publishedAt) <= new Date();

    if (isPublished) {
        return (
            <Chip
                label="Published"
                size="small"
                sx={{
                    backgroundColor: "rgba(52, 199, 89, 0.12)",
                    color: "#34C759", // Apple System Green
                    fontWeight: 600,
                    borderRadius: "6px",
                    letterSpacing: "0.02em",
                }}
            />
        );
    }

    return (
        <Chip
            label="Scheduled"
            size="small"
            sx={{
                backgroundColor: "rgba(0, 122, 255, 0.12)",
                color: "#007AFF", // Apple System Blue
                fontWeight: 600,
                borderRadius: "6px",
                letterSpacing: "0.02em",
            }}
        />
    );
}
