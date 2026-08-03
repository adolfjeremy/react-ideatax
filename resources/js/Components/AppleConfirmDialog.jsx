import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Button,
} from "@mui/material";

function AppleConfirmDialog({ open, onClose, onConfirm, title, message }) {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: {
                    borderRadius: "16px",
                    backgroundColor: "rgba(255, 255, 255, 0.8)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
                    minWidth: "320px",
                },
            }}
            slotProps={{
                backdrop: {
                    sx: {
                        backgroundColor: "rgba(0, 0, 0, 0.2)",
                        backdropFilter: "blur(4px)",
                    },
                },
            }}
        >
            <DialogTitle
                sx={{
                    textAlign: "center",
                    fontWeight: 600,
                    pt: 4,
                    pb: 1,
                    fontSize: "1.1rem",
                }}
            >
                {title || "Are you sure?"}
            </DialogTitle>
            <DialogContent sx={{ textAlign: "center", pb: 3 }}>
                <DialogContentText sx={{ color: "#86868B" }}>
                    {message || "This action cannot be undone."}
                </DialogContentText>
            </DialogContent>
            <DialogActions
                sx={{
                    flexDirection: "column",
                    p: 0,
                    "& > :not(style) ~ :not(style)": {
                        ml: 0,
                        mt: 0,
                    },
                }}
            >
                <Button
                    onClick={onConfirm}
                    fullWidth
                    sx={{
                        color: "#FF3B30", // Apple Red
                        fontWeight: 500,
                        borderTop: "1px solid rgba(0,0,0,0.1)",
                        borderRadius: 0,
                        py: 2,
                        fontSize: "1rem",
                    }}
                >
                    Delete
                </Button>
                <Button
                    onClick={onClose}
                    fullWidth
                    sx={{
                        color: "#007AFF", // Apple Blue
                        fontWeight: 600,
                        borderTop: "1px solid rgba(0,0,0,0.1)",
                        borderRadius: 0,
                        py: 2,
                        fontSize: "1rem",
                        borderBottomLeftRadius: "16px",
                        borderBottomRightRadius: "16px",
                    }}
                >
                    Cancel
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default AppleConfirmDialog;
