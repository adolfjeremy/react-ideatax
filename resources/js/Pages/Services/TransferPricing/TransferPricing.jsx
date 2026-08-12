import React, { lazy, Suspense } from "react";
import {
    Box,
    Typography,
    useTheme,
    Button,
    Link,
    useMediaQuery,
    Grid,
    Skeleton,
} from "@mui/material";
import { usePage } from "@inertiajs/react";
import Guest from "@/Layout/Guest";
import checkLang from "@/utils/checkLang";
import CustomBreadcrumb from "@/Components/CustomBreadcrumb";

// Icons
import {
    FiFile,
    FiDollarSign,
    FiSearch,
    FiClock
} from "react-icons/fi";

// Images
import globe from "@/assets/images/transfer-pricing/globe.png";
import team from "@/assets/images/transfer-pricing/team.png";
import heroImage from "@/assets/images/transfer-pricing-hero.png";
import documentationImg from "@/assets/images/documentation-img.png";

// Components
import { AwardCarousel } from "@/Pages/Home/parts/AwardCarousel";
const OurTeamSlider = lazy(() => import("@/Pages/Home/parts/OurTeamSlider"));

function TransferPricing() {
    const theme = useTheme();
    const { locale, departments = [] } = usePage().props;
    const isMobile = useMediaQuery((theme) => theme.breakpoints.down("md"));

    const routeId = route("transfer-pricing.id");
    const routeEn = route("transfer-pricing");

    return (
        <Guest
            className="services"
            en={routeEn}
            id={routeId}
            jp={routeEn} // Assuming no JP route explicitly required for this one, but Guest needs them usually
            ch={routeEn}
            description={checkLang(
                locale,
                "We are ready to help you prepare transfer pricing documentation that aligns with current tax regulations.",
                "Kami siap membantu Anda menyusun dokumentasi transfer pricing yang sesuai dengan ketentuan perpajakan yang berlaku."
            )}
            seo_title={checkLang(
                locale,
                "Transfer Pricing Documentation Ideatax",
                "Dokumentasi Transfer Pricing Ideatax"
            )}
            href={checkLang(locale, routeEn, routeId)}
        >
            <Box
                sx={{
                    pt: { xs: "120px", md: "150px" },
                    pb: { xs: 8, md: 12 },
                    position: "relative",
                    backgroundImage: `url(${heroImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    minHeight: { xs: "auto", md: "650px" },
                    display: "flex",
                    alignItems: "center"
                }}
            >
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-12 col-md-6 mb-5 mb-md-0">
                            <Typography
                                sx={{
                                    fontFamily: '"Lato", sans-serif',
                                    color: "#111",
                                    fontSize: { xs: "1.4rem", md: "1.8rem" },
                                    fontWeight: 400,
                                    mb: 1,
                                }}
                            >
                                {checkLang(
                                    locale,
                                    "Accurate and Compliant",
                                    "Dokumentasi Transfer Pricing"
                                )}
                            </Typography>
                            <Typography
                                sx={{
                                    fontFamily: '"Lato", sans-serif',
                                    color: "#000",
                                    fontSize: { xs: "2.5rem", md: "3.5rem" },
                                    fontWeight: 700,
                                    lineHeight: 1.1,
                                    letterSpacing: "-1px",
                                    mb: 3,
                                }}
                            >
                                {checkLang(
                                    locale,
                                    "Transfer Pricing Documentation",
                                    "yang Akurat dan Patuh"
                                )}
                            </Typography>
                            <Typography
                                sx={{
                                    fontFamily: '"Lato", sans-serif',
                                    color: "#555",
                                    fontSize: { xs: "0.9rem", md: "1rem" },
                                    mb: 4,
                                    maxWidth: "500px",
                                    lineHeight: 1.6,
                                }}
                            >
                                {checkLang(
                                    locale,
                                    "We are ready to help you prepare transfer pricing documentation that aligns with current tax regulations.",
                                    "Kami siap membantu penyusunan dokumentasi transfer pricing yang sesuai dengan ketentuan perpajakan yang berlaku."
                                )}
                            </Typography>
                            <Button
                                variant="contained"
                                href={route("contact")}
                                sx={{
                                    fontFamily: '"Lato", sans-serif',
                                    bgcolor: "#ffffff",
                                    color: "#000",
                                    borderRadius: "30px",
                                    px: 5,
                                    py: 1.5,
                                    textTransform: "none",
                                    fontWeight: 600,
                                    fontSize: "1rem",
                                    whiteSpace: "nowrap",
                                    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
                                    "&:hover": {
                                        bgcolor: "#fafafa",
                                        boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
                                    },
                                }}
                            >
                                {checkLang(
                                    locale,
                                    "Consult Now",
                                    "Konsultasi Sekarang"
                                )}
                            </Button>
                        </div>
                        <div className="col-12 col-md-6 position-relative" style={{ minHeight: '400px' }}>
                            {/* Floating Pills */}
                            <Box
                                sx={{
                                    position: "absolute",
                                    top: "20%",
                                    right: "10%",
                                    bgcolor: "rgba(255, 255, 255, 0.9)",
                                    backdropFilter: "blur(5px)",
                                    color: "#000",
                                    px: 4,
                                    py: 1.5,
                                    borderRadius: "30px",
                                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                                    fontWeight: 500,
                                    fontSize: "1.2rem",
                                }}
                            >
                                CbCR
                            </Box>
                            <Box
                                sx={{
                                    position: "absolute",
                                    top: "38%",
                                    right: "35%",
                                    bgcolor: "rgba(255, 255, 255, 0.9)",
                                    backdropFilter: "blur(5px)",
                                    color: "#000",
                                    px: 4,
                                    py: 1.5,
                                    borderRadius: "30px",
                                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                                    fontWeight: 500,
                                    fontSize: "1.2rem",
                                }}
                            >
                                Local File
                            </Box>
                            <Box
                                sx={{
                                    position: "absolute",
                                    top: "56%",
                                    right: "10%",
                                    bgcolor: "rgba(255, 255, 255, 0.9)",
                                    backdropFilter: "blur(5px)",
                                    color: "#000",
                                    px: 4,
                                    py: 1.5,
                                    borderRadius: "30px",
                                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                                    fontWeight: 500,
                                    fontSize: "1.2rem",
                                }}
                            >
                                Master File
                            </Box>
                            <Box
                                sx={{
                                    position: "absolute",
                                    top: "74%",
                                    right: "35%",
                                    bgcolor: "rgba(255, 255, 255, 0.9)",
                                    backdropFilter: "blur(5px)",
                                    color: "#000",
                                    px: 4,
                                    py: 1.5,
                                    borderRadius: "30px",
                                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                                    fontWeight: 500,
                                    fontSize: "1.2rem",
                                }}
                            >
                                Benchmarking Study
                            </Box>
                        </div>
                    </div>
                </div>
            </Box>

            {/* Awards */}
            <Box sx={{ py: { xs: 1, md: 3 }, px: { xs: 1, md: 36 }, position: "relative" }}>
                <div className="container position-relative">
                    <AwardCarousel theme={theme} />
                </div>
            </Box>

            {/* Core Card Section */}
            <Box sx={{ py: 8 }}>
                <div className="container">
                    <Box
                        sx={{
                            backgroundImage: `url(${documentationImg})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            borderRadius: "20px",
                            overflow: "hidden",
                            position: "relative",
                            minHeight: "450px",
                            display: "flex",
                            alignItems: "center",
                            p: { xs: 3, md: 6 },
                        }}
                    >
                        <Grid container spacing={4} alignItems="center">
                            <Grid item xs={12} md={7}>
                                <Box
                                    sx={{
                                        background: "linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.02) 100%)",
                                        backdropFilter: "blur(16px)",
                                        WebkitBackdropFilter: "blur(16px)",
                                        borderRadius: "30px",
                                        p: { xs: 4, md: 6 },
                                        border: "1px solid rgba(255, 255, 255, 0.1)",
                                        borderTop: "1px solid rgba(255, 255, 255, 0.4)",
                                        borderLeft: "1px solid rgba(255, 255, 255, 0.4)",
                                        boxShadow: "0 8px 32px 0 rgba(0,0,0,0.4)"
                                    }}
                                >
                                    <Typography variant="h3" sx={{ color: "white", fontWeight: 500, mb: 3, fontSize: { xs: "1.8rem", md: "2.3rem" }, lineHeight: 1.3, letterSpacing: "0.5px" }}>
                                        {checkLang(
                                            locale,
                                            "Transfer Pricing\nDocumentation",
                                            "Dokumentasi\nTransfer Pricing"
                                        ).split("\n").map((line, i) => <span key={i} style={{ display: "block" }}>{line}</span>)}
                                    </Typography>
                                    <Typography sx={{ color: "#e2e8f0", fontSize: { xs: "1rem", md: "1.05rem" }, lineHeight: 1.7, letterSpacing: "0.5px", fontWeight: 300 }}>
                                        {checkLang(
                                            locale,
                                            "is more than just administrative compliance. Proper preparation helps your company manage tax risks, substantiate your applied transfer pricing positions, and mitigate potential future disputes",
                                            "bukan sekadar pemenuhan kewajiban administrasi. Penyusunan yang tepat dapat membantu perusahaan mengelola risiko pajak, mendukung posisi transfer pricing yang diterapkan, dan mengurangi potensi sengketa di kemudian hari."
                                        )}
                                    </Typography>
                                </Box>
                            </Grid>
                            <Grid item xs={12} md={5} sx={{ display: "flex", flexDirection: "column", alignItems: { xs: "center", md: "center" }, gap: 3, justifyContent: "center" }}>
                                <Button
                                    variant="outlined"
                                    href={route("contact")}
                                    sx={{
                                        borderColor: "rgba(255, 255, 255, 0.2)",
                                        color: "white",
                                        textTransform: "none",
                                        borderRadius: "30px",
                                        px: 6,
                                        py: 1.5,
                                        fontSize: "1rem",
                                        fontWeight: 500,
                                        whiteSpace: "nowrap",
                                        background: "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.0) 100%)",
                                        backdropFilter: "blur(12px)",
                                        WebkitBackdropFilter: "blur(12px)",
                                        boxShadow: "0 8px 32px 0 rgba(0,0,0,0.3)",
                                        borderTop: "1px solid rgba(255, 255, 255, 0.4)",
                                        borderLeft: "1px solid rgba(255, 255, 255, 0.4)",
                                        "&:hover": { borderColor: "white", background: "rgba(255,255,255,0.2)" },
                                        width: { xs: "100%", sm: "max-content" },
                                        mr: { md: 8 }
                                    }}
                                >
                                    {checkLang(locale, "Consult Now", "Konsultasi Sekarang")}
                                </Button>
                                <Button
                                    variant="outlined"
                                    href={route("team")}
                                    sx={{
                                        borderColor: "rgba(255, 255, 255, 0.2)",
                                        color: "white",
                                        textTransform: "none",
                                        borderRadius: "30px",
                                        px: 6,
                                        py: 1.5,
                                        fontSize: "1rem",
                                        fontWeight: 500,
                                        background: "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.0) 100%)",
                                        backdropFilter: "blur(12px)",
                                        WebkitBackdropFilter: "blur(12px)",
                                        boxShadow: "0 8px 32px 0 rgba(0,0,0,0.3)",
                                        borderTop: "1px solid rgba(255, 255, 255, 0.4)",
                                        borderLeft: "1px solid rgba(255, 255, 255, 0.4)",
                                        "&:hover": { borderColor: "white", background: "rgba(255,255,255,0.2)" },
                                        width: { xs: "100%", sm: "220px" },
                                        mr: { md: 8 }
                                    }}
                                >
                                    Our Team
                                </Button>
                            </Grid>
                        </Grid>
                    </Box>
                </div>
            </Box>

            {/* Challenges Section */}
            <Box sx={{ py: 10, bgcolor: "#ffffff" }}>
                <div className="container">
                    <Grid container spacing={6} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <Typography
                                sx={{
                                    color: "#111",
                                    fontSize: { xs: "2rem", md: "2.8rem" },
                                    fontWeight: 500,
                                    lineHeight: 1.2,
                                    letterSpacing: "-0.5px",
                                    mb: 4,
                                    maxWidth: "500px"
                                }}
                            >
                                {checkLang(
                                    locale,
                                    "Are You Facing These\nTransfer Pricing Challenges?",
                                    "Apakah Anda Menghadapi\nTantangan Transfer Pricing Ini?"
                                ).split("\n").map((line, i) => <span key={i} style={{ display: "block" }}>{line}</span>)}
                            </Typography>
                            <Box sx={{ mt: 8 }}>
                                <Button
                                    variant="contained"
                                    href={route("contact")}
                                    sx={{
                                        bgcolor: "white",
                                        color: "#111",
                                        borderRadius: "30px",
                                        px: 5,
                                        py: 1.5,
                                        textTransform: "none",
                                        fontWeight: 600,
                                        fontSize: "1.05rem",
                                        boxShadow: "0 15px 35px rgba(0,0,0,0.08)",
                                        border: "1px solid #f9f9f9",
                                        "&:hover": {
                                            bgcolor: "#fafafa",
                                            boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
                                        }
                                    }}
                                >
                                    {checkLang(locale, "Consultation Now", "Konsultasi Sekarang")}
                                </Button>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                                {[
                                    {
                                        icon: <FiFile size={22} />,
                                        en1: "Have Not Yet Prepared the Mandatory",
                                        en2: "Transfer Pricing Documentation",
                                        id1: "Belum Menyusun Dokumentasi",
                                        id2: "Transfer Pricing yang Dipersyaratkan",
                                    },
                                    {
                                        icon: <FiDollarSign size={22} />,
                                        en1: "Difficulty Determining Arm's Length",
                                        en2: "Pricing for Affiliated Transactions",
                                        id1: "Kesulitan Menentukan Harga Wajar",
                                        id2: "untuk Transaksi Afiliasi",
                                    },
                                    {
                                        icon: <FiSearch size={22} />,
                                        en1: "Concerned About Facing",
                                        en2: "Transfer Pricing Audits or Adjustments",
                                        id1: "Khawatir Menghadapi Pemeriksaan ",
                                        id2: "atau Koreksi Transfer Pricing",
                                    },
                                    {
                                        icon: <FiClock size={22} />,
                                        en1: "Limited Time and Internal",
                                        en2: "Resources to Manage Transfer Pricing",
                                        id1: "Keterbatasan Waktu dan Sumber Daya",
                                        id2: "untuk Mengelola Transfer Pricing",
                                    },
                                ].map((item, index) => (
                                    <Box key={index} sx={{ display: "flex", alignItems: "center", gap: 3.5 }}>
                                        <Box
                                            sx={{
                                                minWidth: "75px",
                                                height: "75px",
                                                bgcolor: "white",
                                                borderRadius: "20px",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                boxShadow: "0 15px 35px rgba(0,0,0,0.06)",
                                                border: "1px solid #fdfdfd",
                                                color: "#222",
                                            }}
                                        >
                                            {item.icon}
                                        </Box>
                                        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                                            <Typography sx={{ color: "#888", fontSize: "1.05rem", fontWeight: 400, letterSpacing: "0.2px" }}>
                                                {checkLang(locale, item.en1, item.id1)}
                                            </Typography>
                                            <Typography sx={{ color: "#222", fontSize: "1.15rem", fontWeight: 700, letterSpacing: "0.2px" }}>
                                                {checkLang(locale, item.en2, item.id2)}
                                            </Typography>
                                        </Box>
                                    </Box>
                                ))}
                            </Box>
                        </Grid>
                    </Grid>
                </div>
            </Box>

            {/* Process Section */}
            <Box sx={{ py: 10 }}>
                <div className="container">
                    <Typography
                        align="center"
                        sx={{ color: "#777", mb: 0.5, fontSize: "32px" }}
                    >
                        {checkLang(locale, "Ideatax's Role", "Peran Ideatax")}
                    </Typography>
                    <Typography
                        align="center"
                        sx={{
                            color: "#111",
                            fontSize: { xs: "1.8rem", md: "40px" },
                            fontWeight: 500,
                            mb: 8,
                        }}
                    >
                        {checkLang(locale, "as Your Trusted Partner", "Sebagai Partner Tepercaya Anda")}
                    </Typography>

                    <Grid container spacing={{ xs: 4, md: 8 }} justifyContent="center">
                        {/* LEFT COLUMN */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ textAlign: { xs: "left", md: "center" }, mb: 6 }}>
                                <Typography sx={{ color: "#666", fontSize: { xs: "18px", md: "22px" }, fontWeight: 400, letterSpacing: "0.5px", mb: 0.2 }}>
                                    Transfer Pricing
                                </Typography>
                                <Typography sx={{ color: "#000", fontSize: { xs: "28px", md: "40px" }, fontWeight: 500, letterSpacing: "0.5px" }}>
                                    Documentation
                                </Typography>
                            </Box>

                            <Box sx={{ position: "relative", width: "100%" }}>
                                {/* Vertical line */}
                                <Box sx={{ position: "absolute", left: { xs: "20px", md: "50%" }, transform: { xs: "none", md: "translateX(-50%)" }, top: { xs: "42px", md: "30px" }, bottom: "30px", width: "1px", bgcolor: "#ccc" }} />

                                {[
                                    { text1: "", text2: "Consultation", id1: "", id2: "Konsultasi", color: "#111" },
                                    { text1: "Transfer Pricing", text2: "Analysis", id1: "Analisis", id2: "Transfer Pricing", color: "#547345" },
                                    { text1: "", text2: "Benchmarking", id1: "", id2: "Benchmarking", color: "#2e9a48" },
                                    { text1: "Transfer Pricing Documentation", text2: "Preparation", id1: "Penyusunan", id2: "Transfer Pricing Documentation", color: "#68bc45" }
                                ].map((step, idx) => (
                                    <Box key={idx} sx={{ display: "flex", mb: idx === 3 ? 0 : { xs: 6, md: 10 }, minHeight: "85px", alignItems: "center" }}>
                                        <Box sx={{
                                            width: { xs: "100%", md: "50%" },
                                            textAlign: { xs: "left", md: "right" },
                                            pl: { xs: "60px", md: 0 },
                                            pr: { xs: 0, md: 5 },
                                            position: "relative"
                                        }}>
                                            <Box sx={{
                                                width: "20px", height: "20px", borderRadius: "50%", bgcolor: step.color,
                                                position: "absolute", left: { xs: "10px", md: "auto" }, right: { xs: "auto", md: "-10px" }, top: "50%", transform: "translateY(-50%)", zIndex: 2
                                            }} />
                                            <Typography sx={{ color: "#777", fontSize: { xs: "16px", md: "18px" }, fontWeight: 400, lineHeight: 1.1, mb: 0.2 }}>
                                                {checkLang(locale, step.text1, step.id1)}
                                            </Typography>
                                            <Typography sx={{ fontWeight: 500, color: "#000", fontSize: { xs: "20px", md: "24px" }, lineHeight: 1.1 }}>
                                                {checkLang(locale, step.text2, step.id2)}
                                            </Typography>
                                        </Box>
                                        <Box sx={{ width: { xs: "0%", md: "50%" }, display: { xs: "none", md: "block" } }} />
                                    </Box>
                                ))}
                            </Box>
                        </Grid>

                        {/* RIGHT COLUMN */}
                        <Grid item xs={12} md={6}>
                            <Box sx={{ textAlign: { xs: "left", md: "center" }, mb: 6 }}>
                                <Typography sx={{ color: "#666", fontSize: { xs: "18px", md: "22px" }, fontWeight: 400, letterSpacing: "0.5px", mb: 0.2 }}>
                                    Transfer Pricing
                                </Typography>
                                <Typography sx={{ color: "#000", fontSize: { xs: "28px", md: "40px" }, fontWeight: 500, letterSpacing: "0.5px" }}>
                                    Audit Assistance
                                </Typography>
                            </Box>

                            <Box sx={{ position: "relative", width: "100%" }}>
                                {/* Vertical line */}
                                <Box sx={{ position: "absolute", left: { xs: "20px", md: "50%" }, transform: { xs: "none", md: "translateX(-50%)" }, top: { xs: "42px", md: "30px" }, bottom: "30px", width: "1px", bgcolor: "#ccc" }} />

                                {[
                                    { text1: "", text2: "Consultation", id1: "", id2: "Konsultasi", color: "#111" },
                                    { text1: "Dispute", text2: "Analysis", id1: "Analisis", id2: "Permasalahan", color: "#547345" },
                                    { text1: "Audit", text2: "Representation", id1: "Pendampingan", id2: "Pemeriksaan", color: "#2e9a48" },
                                    { text1: "Audit", text2: "Resolution", id1: "Penyelesaian", id2: "Pemeriksaan", color: "#68bc45" }
                                ].map((step, idx) => (
                                    <Box key={idx} sx={{ display: "flex", mb: idx === 3 ? 0 : { xs: 6, md: 10 }, minHeight: "85px", alignItems: "center" }}>
                                        <Box sx={{ width: { xs: "0%", md: "50%" }, display: { xs: "none", md: "block" } }} />
                                        <Box sx={{
                                            width: { xs: "100%", md: "50%" },
                                            textAlign: "left",
                                            pl: { xs: "60px", md: 5 },
                                            position: "relative"
                                        }}>
                                            <Box sx={{
                                                width: "20px", height: "20px", borderRadius: "50%", bgcolor: step.color,
                                                position: "absolute", left: { xs: "10px", md: "-10px" }, top: "50%", transform: "translateY(-50%)", zIndex: 2
                                            }} />
                                            <Typography sx={{ color: "#777", fontSize: { xs: "16px", md: "18px" }, fontWeight: 400, lineHeight: 1.1, mb: 0.2 }}>
                                                {checkLang(locale, step.text1, step.id1)}
                                            </Typography>
                                            <Typography sx={{ fontWeight: 500, color: "#000", fontSize: { xs: "20px", md: "24px" }, lineHeight: 1.1 }}>
                                                {checkLang(locale, step.text2, step.id2)}
                                            </Typography>
                                        </Box>
                                    </Box>
                                ))}
                            </Box>
                        </Grid>
                    </Grid>

                    <Box sx={{ textAlign: "center", mt: 6 }}>
                        <Button
                            variant="contained"
                            href={route("contact")}
                            sx={{
                                bgcolor: "white",
                                color: "#111",
                                borderRadius: "30px",
                                px: 5,
                                py: 1.5,
                                textTransform: "none",
                                fontWeight: 600,
                                fontSize: "1.05rem",
                                boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
                                border: "1px solid #f9f9f9",
                                "&:hover": {
                                    bgcolor: "#fafafa",
                                    boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
                                }
                            }}
                        >
                            {checkLang(locale, "Consult Now", "Konsultasi Sekarang")}
                        </Button>
                    </Box>
                </div>
            </Box>

            {/* Team Section */}
            {/* PARTNERS / TEAM SLIDER SECTION */}
            <Box sx={{ py: 10 }}>
                <div className="container">
                    <div className="row">
                        <div className="col-12 mb-5">
                            <Typography sx={{ color: "#555", fontSize: { xs: "1.1rem", md: "1.4rem" }, fontWeight: 400, mb: 0 }}>
                                {checkLang(locale, "Why Ideatax", "Kenapa Ideatax")}
                            </Typography>
                            <Typography sx={{ color: "#111", fontSize: { xs: "2.2rem", md: "2.8rem" }, fontWeight: 600, letterSpacing: "-0.5px" }}>
                                {checkLang(locale, "Is Your Best Choice", "Adalah Pilihan Terbaik")}
                            </Typography>
                        </div>
                    </div>
                    <div className="row">
                        <Box sx={{ px: { xs: "1rem", md: "3rem" } }} className="col-12 position-relative">
                            <Suspense fallback={<Skeleton variant="rectangular" width="100%" height={400} />}>
                                <OurTeamSlider
                                    checkLang={checkLang}
                                    theme={theme}
                                    locale={locale}
                                    departments={departments}
                                />
                            </Suspense>
                        </Box>
                    </div>
                    <div className="row">
                        <Box className="col-12">
                            <Box sx={{ textAlign: "center", mt: 6 }}>
                                <Button
                                    variant="contained"
                                    href={route("contact")}
                                    sx={{
                                        bgcolor: "white",
                                        color: "#111",
                                        borderRadius: "30px",
                                        px: 5,
                                        py: 1.5,
                                        textTransform: "none",
                                        fontWeight: 600,
                                        fontSize: "1.05rem",
                                        boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
                                        border: "1px solid #f9f9f9",
                                        "&:hover": {
                                            bgcolor: "#fafafa",
                                            boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
                                        }
                                    }}
                                >
                                    {checkLang(locale, "Consult Now", "Konsultasi Sekarang")}
                                </Button>
                            </Box>
                        </Box>
                    </div>
                </div>
            </Box>
        </Guest>
    );
}

export default TransferPricing;
