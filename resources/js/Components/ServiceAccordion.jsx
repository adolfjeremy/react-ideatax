import { useState } from "react";
import {
    Box,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Typography,
    useTheme,
    List,
    ListItemButton,
    ListItemText,
} from "@mui/material";
import { GoArrowUpRight } from "react-icons/go";
import { MdExpandMore } from "react-icons/md";
import checkLang from "@/utils/checkLang";

function ServiceAccordion({ categorized, locale }) {
    const theme = useTheme();
    const [expanded, setExpanded] = useState(false);
    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };

    return (
        <Box
            sx={{
                border: `2px solid ${theme.palette.custom.yellow}`,
                padding: 1,
                borderRadius: 2,
                backgroundColor: "white",
            }}
        >
            {categorized.map((category, idx) => (
                <Accordion
                    key={`cat-${category.id || idx}`}
                    expanded={expanded === `panel${idx + 1}`}
                    onChange={handleChange(`panel${idx + 1}`)}
                    sx={{ border: "none", boxShadow: "none" }}
                >
                    <AccordionSummary
                        expandIcon={
                            expanded === `panel${idx + 1}` ? (
                                <MdExpandMore />
                            ) : (
                                <GoArrowUpRight />
                            )
                        }
                        sx={{
                            "&:hover": {
                                span: {
                                    color: theme.palette.custom.yellow,
                                },
                            },
                        }}
                        aria-controls={`panel${idx + 1}-content`}
                        id={`panel${idx + 1}-header`}
                    >
                        <Typography
                            component="span"
                            sx={{
                                transition: "color 200ms",
                                fontSize:"1.5rem",
                                fontWeight:"300",
                                letterSpacing: "12%",
                                lineHeight:"15px",
                                [theme.breakpoints.down("md")]: {
                                    fontSize: "0.75rem",
                                },
                                color:
                                    expanded === `panel${idx + 1}`
                                        ? theme.palette.custom.yellow
                                        : theme.palette.custom.black,
                            }}
                        >
                            {checkLang(
                                locale,
                                category.title_eng,
                                category.title,
                                category.title_jp,
                                category.title_ch
                            )}
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <List component="div" disablePadding>
                            {category.id === 1 && (
                                <ListItemButton
                                    component="a"
                                    href={checkLang(
                                        locale,
                                        route("tax-report"),
                                        route("tax-report.id"),
                                        route("tax-report.jp"),
                                        route("tax-report.ch")
                                    )}
                                    key={`cat-${category.id}-tax-report`}
                                    sx={{
                                        pl: 1,
                                        justifyContent: "start",
                                        gap: 1,
                                    }}
                                >
                                    <Box>
                                        <MdExpandMore />
                                    </Box>
                                    <ListItemText
                                        sx={{
                                            fontSize:"1.5rem",
                                            fontWeight:"300",
                                            letterSpacing: "12%",
                                            lineHeight:"15px",
                                            [theme.breakpoints.down("md")]: {
                                                fontSize: "0.75rem",
                                            },
                                            color: theme.palette.custom.black,
                                        }}
                                        primary={checkLang(
                                            locale,
                                            "Annual Tax Return Reporting Service for Corporations and Individuals",
                                            "Layanan Pelaporan SPT Tahunan Badan dan Pribadi"
                                        )}
                                    />
                                </ListItemButton>
                            )}

                            {category.id === 2 && (
                                <>
                                    <ListItemButton
                                        component="a"
                                        href={checkLang(
                                            locale,
                                            route("tax-audit"),
                                            route("tax-audit.id"),
                                            route("tax-audit.jp"),
                                            route("tax-audit.ch")
                                        )}
                                        key={`cat-${category.id}-tax-audit`}
                                        sx={{
                                            pl: 1,
                                            justifyContent: "start",
                                            gap: 1,
                                        }}
                                    >
                                        <Box>
                                            <MdExpandMore />
                                        </Box>
                                        <ListItemText
                                            sx={{

                                            fontSize:"1.5rem",
                                            fontWeight:"300",
                                            letterSpacing: "12%",
                                            lineHeight:"15px",
                                            [theme.breakpoints.down("md")]: {
                                                fontSize: "0.75rem",
                                            },
                                            color: theme.palette.custom.black,
                                            }}
                                            primary={checkLang(
                                                locale,
                                                "Tax Audit Assistance",
                                                "Bantuan Pemeriksaan Pajak"
                                            )}
                                        />
                                    </ListItemButton>

                                    <ListItemButton
                                        component="a"
                                        href={checkLang(
                                            locale,
                                            route("tax-refund"),
                                            route("tax-refund.id"),
                                            route("tax-refund.jp"),
                                            route("tax-refund.ch")
                                        )}
                                        key={`cat-${category.id}-tax-refund`}
                                        sx={{
                                            pl: 1,
                                            justifyContent: "start",
                                            gap: 1,
                                        }}
                                    >
                                        <Box>
                                            <MdExpandMore />
                                        </Box>
                                        <ListItemText
                                            sx={{
                                            fontSize:"1.5rem",
                                            fontWeight:"300",
                                            letterSpacing: "12%",
                                            lineHeight:"15px",
                                            [theme.breakpoints.down("md")]: {
                                                fontSize: "0.75rem",
                                            },
                                            color: theme.palette.custom.black,
                                        }}
                                            primary={checkLang(
                                                locale,
                                                "Tax Refund Assistance",
                                                "Bantuan Pengembalian Pajak",
                                                "税金の還付 サポート"
                                            )}
                                        />
                                    </ListItemButton>

                                    <ListItemButton
                                        component="a"
                                        href={checkLang(
                                            locale,
                                            route("sp2dk"),
                                            route("sp2dk.id"),
                                            route("sp2dk.jp"),
                                            route("sp2dk.ch")
                                        )}
                                        key={`cat-${category.id}-sp2dk`}
                                        sx={{
                                            pl: 1,
                                            justifyContent: "start",
                                            gap: 1,
                                        }}
                                    >
                                        <Box>
                                            <MdExpandMore />
                                        </Box>
                                        <ListItemText
                                            sx={{
                                            fontSize:"1.5rem",
                                            fontWeight:"300",
                                            letterSpacing: "12%",
                                            lineHeight:"15px",
                                            [theme.breakpoints.down("md")]: {
                                                fontSize: "0.75rem",
                                            },
                                            color: theme.palette.custom.black,
                                        }}
                                            primary={checkLang(
                                                locale,
                                                "SP2DK Assistance",
                                                "Pendampingan Surat Permintaan Penjelasan Data dan/atau Informasi (SP2DK)"
                                            )}
                                        />
                                    </ListItemButton>
                                </>
                            )}

                            {category.id === 3 && (
                                <ListItemButton
                                    component="a"
                                    href={checkLang(
                                        locale,
                                        route("tax-planning"),
                                        route("tax-planning.id"),
                                        route("tax-planning.jp"),
                                        route("tax-planning.ch")
                                    )}
                                    key={`cat-${category.id}-tax-planning`}
                                    sx={{
                                        pl: 1,
                                        justifyContent: "start",
                                        gap: 1,
                                    }}
                                >
                                    <Box>
                                        <MdExpandMore />
                                    </Box>
                                    <ListItemText
                                        sx={{
                                            fontSize:"1.5rem",
                                            fontWeight:"300",
                                            letterSpacing: "12%",
                                            lineHeight:"15px",
                                            [theme.breakpoints.down("md")]: {
                                                fontSize: "0.75rem",
                                            },
                                            color: theme.palette.custom.black,
                                        }}
                                        primary={checkLang(
                                            locale,
                                            "Tax Planning",
                                            "Perencanaan Pajak"
                                        )}
                                    />
                                </ListItemButton>
                            )}

                            {category.id === 4 && (
                                <ListItemButton
                                    component="a"
                                    href={checkLang(
                                        locale,
                                        route("transfer-pricing"),
                                        route("transfer-pricing.id"),
                                        route("transfer-pricing.jp"),
                                        route("transfer-pricing.ch")
                                    )}
                                    key={`cat-${category.id}-transfer-pricing`}
                                    sx={{
                                        pl: 1,
                                        justifyContent: "start",
                                        gap: 1,
                                    }}
                                >
                                    <Box>
                                        <MdExpandMore />
                                    </Box>
                                    <ListItemText
                                        sx={{
                                            fontSize:"1.5rem",
                                            fontWeight:"300",
                                            letterSpacing: "12%",
                                            lineHeight:"15px",
                                            [theme.breakpoints.down("md")]: {
                                                fontSize: "0.75rem",
                                            },
                                            color: theme.palette.custom.black,
                                        }}
                                        primary={checkLang(
                                            locale,
                                            "Transfer Pricing Documentation",
                                            "Dokumentasi Transfer Pricing"
                                        )}
                                    />
                                </ListItemButton>
                            )}

                            {category.id === 6 && (
                                <ListItemButton
                                    component="a"
                                    href={checkLang(
                                        locale,
                                        route("aeo"),
                                        route("aeo.id"),
                                        route("aeo.jp"),
                                        route("aeo.ch")
                                    )}
                                    key={`cat-${category.id}-aeo`}
                                    sx={{
                                        pl: 1,
                                        justifyContent: "start",
                                        gap: 1,
                                    }}
                                >
                                    <Box>
                                        <MdExpandMore />
                                    </Box>
                                    <ListItemText
                                        sx={{
                                            fontSize:"1.5rem",
                                            fontWeight:"300",
                                            letterSpacing: "12%",
                                            lineHeight:"15px",
                                            [theme.breakpoints.down("md")]: {
                                                fontSize: "0.75rem",
                                            },
                                            color: theme.palette.custom.black,
                                        }}
                                        primary={checkLang(
                                            locale,
                                            "Customs Solutions for Authorized Economic Operator (AEO)",
                                            "Solusi Bea Cukai untuk Authorized Economic Operator (AEO)"
                                        )}
                                    />
                                </ListItemButton>
                            )}

                            {category.services.map((service) => (
                                <ListItemButton
                                    component="a"
                                    href={checkLang(
                                        locale,
                                        route(
                                            "service-detail",
                                            service.slug_eng
                                        ),
                                        route(
                                            "service-detail.id",
                                            service.slug
                                        ),
                                        route(
                                            "service-detail.jp",
                                            service.slug_jpn
                                        ),
                                        route(
                                            "service-detail.ch",
                                            service.slug_ch
                                        )
                                    )}
                                    key={`service-${
                                        service.id || service.slug
                                    }`}
                                    sx={{
                                        pl: 1,
                                        justifyContent: "start",
                                        gap: 1,
                                    }}
                                >
                                    <Box>
                                        <MdExpandMore />
                                    </Box>
                                    <ListItemText
                                        sx={{
                                            fontSize:"1.5rem",
                                            fontWeight:"300",
                                            letterSpacing: "12%",
                                            lineHeight:"15px",
                                            [theme.breakpoints.down("md")]: {
                                                fontSize: "0.75rem",
                                            },
                                            color: theme.palette.custom.black,
                                        }}  
                                        primary={checkLang(
                                            locale,
                                            service.title_eng,
                                            service.title,
                                            service.title_jp,
                                            service.title_ch
                                        )}
                                    />
                                </ListItemButton>
                            ))}
                        </List>
                    </AccordionDetails>
                </Accordion>
            ))}
        </Box>
    );
}

export default ServiceAccordion;
