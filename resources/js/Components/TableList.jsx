import { DataGrid } from "@mui/x-data-grid";

function TableList({ columns, rows }) {
    return (
        <DataGrid
            columns={columns}
            rows={rows}
            getRowId={(row) => row.id}
            initialState={{
                pagination: {
                    paginationModel: {
                        pageSize: 10,
                    },
                },
            }}
            pageSizeOptions={[5, 10, 20]}
            getRowClassName={(params) =>
                params.indexRelativeToCurrentPage % 2 === 0 ? "even" : "odd"
            }
            autoHeight
            columnHeaderHeight={56}
            sx={{
                border: "none", // Remove outer border for minimalist look
                borderRadius: "14px",
                overflow: "hidden",
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.04)", 
                backgroundColor: "#FFFFFF",
                "& .MuiDataGrid-columnHeaders": {
                    backgroundColor: "#FFFFFF !important", // Force pure white to blend with body
                    borderBottom: "1px solid rgba(0, 0, 0, 0.04)", // Add a very subtle separator so it doesn't look completely formless
                },
                "& .MuiDataGrid-columnHeadersInner": {
                    backgroundColor: "#FFFFFF !important",
                },
                "& .MuiDataGrid-columnHeader": {
                    backgroundColor: "#FFFFFF !important",
                    padding: "0 20px", 
                },
                "& .MuiDataGrid-filler": {
                    backgroundColor: "#FFFFFF !important",
                },
                "& .MuiDataGrid-scrollbarFiller": {
                    backgroundColor: "#FFFFFF !important",
                },
                "& .MuiDataGrid-columnHeaderTitle": {
                    color: "#1D1D1F", // Dark text
                    fontSize: "0.875rem", // Larger font
                    fontWeight: 700, // Thicker font
                },
                "& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within": {
                    outline: "none",
                },
                "& .MuiDataGrid-cell": {
                    borderBottom: "1px solid rgba(0, 0, 0, 0.03)", // Very subtle divider
                    padding: "0 20px",
                    color: "#1D1D1F", // Apple primary text
                    fontSize: "0.875rem",
                    display: "flex",
                    alignItems: "center",
                },
                "& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within": {
                    outline: "none",
                },
                "& .MuiDataGrid-row:hover": {
                    backgroundColor: "rgba(0, 0, 0, 0.02)", // Extremely subtle hover
                },
                "& .MuiDataGrid-row.even, & .MuiDataGrid-row.odd": {
                    backgroundColor: "transparent", 
                },
                "& .MuiDataGrid-footerContainer": {
                    borderTop: "1px solid rgba(0, 0, 0, 0.04)",
                    backgroundColor: "#FFFFFF",
                    color: "#86868B",
                },
                "& .MuiDataGrid-iconSeparator": {
                    display: "none",
                },
            }}
        />
    );
}

export default TableList;
