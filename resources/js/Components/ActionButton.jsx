import { useState, useContext } from "react";
import { router } from "@inertiajs/react";
import { IconButton, Menu, MenuItem } from "@mui/material";
import { BsThreeDotsVertical } from "react-icons/bs";
import { SpinnerContext } from "@/Context/SpinnerContext";
import { AlertContext } from "@/Context/AlertContext";
import AppleConfirmDialog from "./AppleConfirmDialog";

function ActionButton({
    destination,
    deleteRoute,
    needEdit = true,
    needView = false,
    onView = null,
    method = "delete",
}) {
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    const { toggleSpinner } = useContext(SpinnerContext);
    const { toggleAlert } = useContext(AlertContext);

    const [dialogOpen, setDialogOpen] = useState(false);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleDeleteClick = () => {
        handleClose();
        setDialogOpen(true);
    };

    const confirmDelete = () => {
        setDialogOpen(false);
        if (method === "delete") {
            router.delete(deleteRoute, {
                onStart: () => {
                    toggleSpinner(true);
                },
                onSuccess: () => {
                    toggleSpinner(false);
                    toggleAlert(true);
                },
                preserveScroll: true,
            });
        } else {
            router.post(deleteRoute, {
                onStart: () => {
                    toggleSpinner(true);
                },
                onSuccess: () => {
                    toggleSpinner(false);
                    toggleAlert(true);
                },
            });
        }
    };

    return (
        <div>
            <IconButton
                id="basic-button"
                aria-controls={open ? "basic-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={open ? "true" : undefined}
                onClick={handleClick}
            >
                <BsThreeDotsVertical />
            </IconButton>
            <Menu
                id="basic-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                MenuListProps={{
                    "aria-labelledby": "basic-button",
                }}
            >
                {needView && (
                    <MenuItem onClick={() => {
                        handleClose();
                        if(onView) onView();
                    }}>
                        View
                    </MenuItem>
                )}
                {needEdit && (
                    <MenuItem onClick={() => router.visit(destination)}>
                        Edit
                    </MenuItem>
                )}
                {method == "delete" ? (
                    <MenuItem onClick={handleDeleteClick}>Delete</MenuItem>
                ) : (
                    <MenuItem onClick={handleDeleteClick}>Delete</MenuItem>
                )}
            </Menu>

            <AppleConfirmDialog
                open={dialogOpen}
                onClose={() => setDialogOpen(false)}
                onConfirm={confirmDelete}
            />
        </div>
    );
}

export default ActionButton;
