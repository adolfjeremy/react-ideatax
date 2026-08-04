import { Box, Link, Typography, useTheme } from "@mui/material";
import formatDate from "@/utils/formatDate";

export default function RegulationList({ regulations }) {
    const theme = useTheme();
    return (
        <div className="row d-flex justify-content-between mt-4">
            {regulations.map((regulation) => (
                <div className="col-12 col-md-6 py-0 py-md-4" key={regulation.id}>
                    <Link href={`/storage/${regulation.document}`} target="_blank" sx={{
                        color: theme.palette.custom.white,
                        fontSize: "1.5rem",
                        fontWeight: "300",
                        letterSpacing: "7%",
                        lineHeight: "29px",
                        textDecoration: "none",
                        "&:hover" : {
                            color: theme.palette.custom.yellow
                        },
                        [theme.breakpoints.down("md")]: {
                            fontSize: "1rem",
                        },
                    }}>{regulation.title}</Link>
                    <Typography sx={{
                        color: theme.palette.custom.yellow,
                        fontSize: "0.875rem",
                        marginTop: 1
                    }}>
                        {regulation.published_at 
                            ? formatDate(regulation.published_at, true) 
                            : formatDate(regulation.created_at)}
                    </Typography>
                    <hr style={{
                        height: "1px",
                        widht: "100%",
                        color: theme.palette.custom.white,
                    }}/>
                </div>
            ))}
        </div>
    );
}