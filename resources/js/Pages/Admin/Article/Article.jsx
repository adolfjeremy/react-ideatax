import { usePage } from "@inertiajs/react";
import { Button } from "@mui/material";
import AuthLayout from "@/Layout/AuthLayout";
import TableList from "@/Components/TableList";
import ActionButton from "@/Components/ActionButton";
import StatusChip from "@/Components/StatusChip";
import FilterTabs from "@/Components/FilterTabs";
import { useState } from "react";

function Article() {
    const { articles } = usePage().props;
    const [filter, setFilter] = useState("All");

    const filteredArticles = articles.filter(article => {
        const isPublished = !article.published_at || new Date(article.published_at) <= new Date();
        if (filter === "Published") return isPublished;
        if (filter === "Scheduled") return !isPublished;
        return true;
    });

    const columns = [
        {
            field: "title_eng",
            headerName: "Title",
            flex: 0.6,
            headerAlign: "left",
            align: "left",
        },
        {
            field: "SEO_title_eng",
            headerName: "SEO Title",
            flex: 1,
            headerAlign: "left",
            align: "left",
        },
        {
            field: "published_at",
            headerName: "Status",
            flex: 0.5,
            renderCell: (params) => (
                <StatusChip publishedAt={params.row.published_at} />
            ),
            headerAlign: "center",
            align: "center",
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
            headerAlign: "center",
            align: "center",
        },
        {
            field: "actions",
            headerName: "Actions",
            type: "actions",
            renderCell: (params) => (
                <ActionButton
                    param={params}
                    destination={route("articles.edit", params.row.id)}
                    deleteRoute={route("articles.destroy", params.row.id)}
                />
            ),
            headerAlign: "center",
            align: "center",
        },
    ];
    return (
        <AuthLayout sectionHeading="Articles">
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
                            href={route("articles.create")}
                            variant="contained"
                        >
                            Create new Article
                        </Button>
                    </div>
                </div>
                <div className="row mt-5">
                    <TableList rows={filteredArticles} columns={columns} />
                </div>
            </div>
        </AuthLayout>
    );
}

export default Article;
