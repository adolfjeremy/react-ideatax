import ReactDOMServer from "react-dom/server";
import { createInertiaApp } from "@inertiajs/react";
import createServer from "@inertiajs/react/server";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { route } from "../../vendor/tightenco/ziggy";
import { ThemeProvider, createTheme } from "@mui/material";
import SpinnerContextProvider from "./Context/SpinnerContext";
import AlertContextProvider from "./Context/AlertContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/sass/index.scss";

import "@/utils/i18next";
const theme = createTheme({
    palette: {
        primary: {
            main: "#007AFF",
        },
        background: {
            default: "#F5F5F7",
            paper: "#FFFFFF",
        },
        text: {
            primary: "#1D1D1F",
            secondary: "#86868B",
        },
        custom: {
            lightBlue: "#005b96",
            darkBlue: "#03396c",
            yellow: "#FFBF00",
            white: "#fafafa",
            black: "#191919",
            gray: "#F4F4F4",
            blue: "#7090f0"
        },
    },
    typography: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        button: {
            textTransform: "none",
            fontWeight: 500,
        },
    },
    shape: {
        borderRadius: 12,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    boxShadow: "none",
                    "&:hover": {
                        boxShadow: "none",
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: "none",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                },
            },
        },
        MuiDrawer: {
            styleOverrides: {
                paper: {
                    backgroundColor: "rgba(255, 255, 255, 0.7)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    borderRight: "1px solid rgba(0,0,0,0.05)",
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: "rgba(255, 255, 255, 0.7)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                    color: "#1D1D1F",
                    boxShadow: "none",
                    borderBottom: "1px solid rgba(0,0,0,0.05)",
                },
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    backgroundColor: "#FFFFFF",
                    "& fieldset": {
                        borderColor: "rgba(0,0,0,0.1)",
                    },
                    "&:hover fieldset": {
                        borderColor: "rgba(0,0,0,0.2)",
                    },
                    "&.Mui-focused fieldset": {
                        borderColor: "#007AFF",
                    },
                },
            },
        },
    },
});

createServer((page) =>
    createInertiaApp({
        page,
        render: ReactDOMServer.renderToString,
        title: (title) => `${title}`,
        resolve: (name) =>
            resolvePageComponent(
                `./Pages/${name}.jsx`,
                import.meta.glob("./Pages/**/*.jsx", { eager: true })
            ),
        setup: ({ App, props }) => {
            global.route = (name, params, absolute) =>
                route(name, params, absolute, {
                    ...page.props.ziggy,
                    location: new URL(page.props.ziggy.location),
                });

            return (
                <ThemeProvider theme={theme}>
                    <SpinnerContextProvider>
                        <AlertContextProvider>
                            <App {...props} />
                        </AlertContextProvider>
                    </SpinnerContextProvider>
                </ThemeProvider>
            );
        },
    })
);
