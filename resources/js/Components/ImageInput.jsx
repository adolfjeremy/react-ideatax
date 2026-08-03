import { useState, useEffect } from "react";
import { Box, TextField, Typography } from "@mui/material";

function ImageInput({ label, id, onChange, existingImageUrl, error, helperText }) {
    const [previewUrl, setPreviewUrl] = useState(existingImageUrl || null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const objectUrl = URL.createObjectURL(file);
            setPreviewUrl(objectUrl);
        } else {
            // User cancelled file selection
            setPreviewUrl(existingImageUrl || null);
        }
        
        // Pass the event up to the parent form handler
        if (onChange) {
            onChange(e);
        }
    };

    // Cleanup object URL to avoid memory leaks
    useEffect(() => {
        return () => {
            if (previewUrl && previewUrl !== existingImageUrl) {
                URL.revokeObjectURL(previewUrl);
            }
        };
    }, [previewUrl, existingImageUrl]);

    return (
        <Box sx={{ width: "100%", mt: 1 }}>
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 500, color: "#1D1D1F" }}>
                {label}
            </Typography>
            
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    p: 2,
                    borderRadius: "12px",
                    backgroundColor: "#F5F5F7",
                    border: error ? "1px solid #FF3B30" : "1px solid rgba(0,0,0,0.05)",
                }}
            >
                {/* Image Preview Box */}
                <Box
                    sx={{
                        width: 100,
                        height: 100,
                        flexShrink: 0,
                        borderRadius: "8px",
                        overflow: "hidden",
                        backgroundColor: "#FFFFFF",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                    }}
                >
                    {previewUrl ? (
                        <img 
                            src={previewUrl} 
                            alt="Preview" 
                            style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                        />
                    ) : (
                        <Typography variant="caption" color="text.secondary">
                            No Image
                        </Typography>
                    )}
                </Box>

                {/* File Input */}
                <Box sx={{ flexGrow: 1 }}>
                    <TextField
                        id={id}
                        type="file"
                        onChange={handleFileChange}
                        variant="outlined"
                        fullWidth
                        size="small"
                        InputLabelProps={{ shrink: true }}
                        sx={{
                            backgroundColor: "#FFFFFF",
                            "& fieldset": { border: "none" } // Hide fieldset because outer box handles it
                        }}
                    />
                    {error && helperText && (
                        <Typography variant="caption" color="error" sx={{ display: "block", mt: 1 }}>
                            {helperText}
                        </Typography>
                    )}
                </Box>
            </Box>
        </Box>
    );
}

export default ImageInput;
