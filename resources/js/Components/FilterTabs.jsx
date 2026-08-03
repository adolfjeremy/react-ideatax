import { ToggleButton, ToggleButtonGroup, styled } from "@mui/material";

const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
    backgroundColor: "rgba(142, 142, 147, 0.12)", // iOS system gray background
    borderRadius: "8px",
    padding: "2px",
    "& .MuiToggleButtonGroup-grouped": {
        margin: "2px",
        border: 0,
        borderRadius: "6px !important",
        textTransform: "none",
        fontWeight: 500,
        color: "#8E8E93",
        padding: "4px 16px",
        transition: "all 0.2s ease-in-out",
        "&.Mui-selected": {
            backgroundColor: "#FFFFFF",
            color: "#1D1D1F",
            boxShadow: "0 2px 4px rgba(0,0,0,0.06), 0 0 1px rgba(0,0,0,0.1)",
            "&:hover": {
                backgroundColor: "#FFFFFF",
            },
        },
        "&:hover": {
            backgroundColor: "rgba(0,0,0,0.04)",
        },
    },
}));

export default function FilterTabs({ filter, setFilter }) {
    const handleChange = (event, newFilter) => {
        if (newFilter !== null) {
            setFilter(newFilter);
        }
    };

    return (
        <StyledToggleButtonGroup
            value={filter}
            exclusive
            onChange={handleChange}
            aria-label="Publication status filter"
            size="small"
        >
            <ToggleButton value="All" aria-label="all">
                All
            </ToggleButton>
            <ToggleButton value="Published" aria-label="published">
                Published
            </ToggleButton>
            <ToggleButton value="Scheduled" aria-label="scheduled">
                Scheduled
            </ToggleButton>
        </StyledToggleButtonGroup>
    );
}
