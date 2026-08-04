import { usePage } from "@inertiajs/react";
import { Button } from "@mui/material";
import AuthLayout from "@/Layout/AuthLayout";
import TableList from "@/Components/TableList";
import ActionButton from "@/Components/ActionButton";
import StatusChip from "@/Components/StatusChip";
import FilterTabs from "@/Components/FilterTabs";
import { useState } from "react";

function Regulation() {
    const { regulations } = usePage().props;
    const [filter, setFilter] = useState("All");

    const filteredRegulations = regulations.filter(regulation => {
        const isPublished = !regulation.published_at || new Date(regulation.published_at) <= new Date();
        if (filter === "Published") return isPublished;
        if (filter === "Scheduled") return !isPublished;
        return true;
    });

    const columns = [
        {
            field: "title_eng",
            headerName: "Title",
            flex: 0.6,
        },
        {
            field: "document",
            headerName: "Document",
            renderCell: (params) => <a href={`/storage/${params.row.document}`} target="_blank">Regulation PDF</a>,
            flex: 1,
        },
        {
            field: "published_at",
            headerName: "Status",
            flex: 0.5,
            renderCell: (params) => (
                <StatusChip publishedAt={params.row.published_at} />
            ),
        },
        {
            field: "created_at",
            headerName: "Date Created",
            flex: 0.5,
            renderCell: (params) => {
                if (params.row.published_at) {
                    const date = new Date(params.row.published_at);
                    return `${date.getDate()} ${date.toLocaleString('id-ID', { month: 'short' })} ${date.getFullYear()}`;
                }
                if (!params.row.created_at) return "-";
                const date = new Date(params.row.created_at);
                const hours = date.getHours().toString().padStart(2, '0');
                const minutes = date.getMinutes().toString().padStart(2, '0');
                return `${date.getDate()} ${date.toLocaleString('id-ID', { month: 'short' })} ${date.getFullYear()} ${hours}:${minutes}`;
            },
        },
        {
            field: "actions",
            headerName: "Actions",
            type: "actions",
            renderCell: (params) => (
                <ActionButton
                    param={params}
                    destination={route("regulations.edit", params.row.id)}
                    deleteRoute={route("regulations.destroy", params.row.id)}
                />
            ),
        },
    ];
    return (
        <AuthLayout sectionHeading="Advisories">
            <div className="container">
                <div className="row">
                    <div className="col-12 d-flex align-items-center justify-content-between mb-4">
                        <FilterTabs filter={filter} setFilter={setFilter} />
                        <Button
                            sx={{
                                textTransform: "none",
                                fontSize: "0.8rem",
                                fontWeight: 500,
                            }}
                            href={route("regulations.create")}
                            variant="contained"
                        >
                            Create new Library
                        </Button>
                    </div>
                </div>
                <div className="row mt-5">
                    <TableList rows={filteredRegulations} columns={columns} />
                </div>
            </div>
        </AuthLayout>
    );
}

export default Regulation;
