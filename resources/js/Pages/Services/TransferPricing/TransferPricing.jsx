import {
    Box,
    Typography,
    useTheme,
    Button,
    Link,
    useMediaQuery,
    Grid,
} from "@mui/material";
import { usePage } from "@inertiajs/react";
import Guest from "@/Layout/Guest";
import checkLang from "@/utils/checkLang";
import CustomBreadcrumb from "@/Components/CustomBreadcrumb";

// Icons
import {
    MdOutlineDescription,
    MdOutlineAttachMoney,
    MdOutlineSearch,
    MdOutlineAccessTime
} from "react-icons/md";

// Images
import globe from "@/assets/images/transfer-pricing/globe.png";
import team from "@/assets/images/transfer-pricing/team.png";
import heroImage from "@/assets/images/transfer-pricing-hero.png";

// Components
import { AwardCarousel } from "@/Pages/Home/parts/AwardCarousel";

function TransferPricing() {
    const theme = useTheme();
    const { locale } = usePage().props;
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
                                    color: "#1a1a1a",
                                    fontSize: { xs: "1.2rem", md: "1.8rem" },
                                    fontWeight: 500,
                                    mb: 0,
                                }}
                            >
                                {checkLang(
                                    locale,
                                    "Accurate and Compliant",
                                    "Akurat dan Patuh"
                                )}
                            </Typography>
                            <Typography
                                sx={{
                                    color: "#000",
                                    fontSize: { xs: "2.5rem", md: "4rem" },
                                    fontWeight: 700,
                                    lineHeight: 1.1,
                                    mb: 2,
                                }}
                            >
                                {checkLang(
                                    locale,
                                    <>Transfer Pricing <br /> Documentation</>,
                                    <>Dokumentasi <br /> Transfer Pricing</>
                                )}
                            </Typography>
                            <Typography
                                sx={{
                                    color: "#555",
                                    fontSize: { xs: "0.9rem", md: "1rem" },
                                    mb: 4,
                                    maxWidth: "450px",
                                    lineHeight: 1.6,
                                }}
                            >
                                {checkLang(
                                    locale,
                                    "We are ready to help you prepare transfer pricing documentation that aligns with current tax regulations.",
                                    "Kami siap membantu Anda menyusun dokumentasi transfer pricing yang sesuai dengan ketentuan perpajakan yang berlaku."
                                )}
                            </Typography>
                            <Button
                                variant="contained"
                                href={route("contact")}
                                sx={{
                                    bgcolor: "#ffffff",
                                    color: "#000",
                                    borderRadius: "30px",
                                    px: 5,
                                    py: 1.5,
                                    textTransform: "none",
                                    fontWeight: "bold",
                                    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                                    "&:hover": {
                                        bgcolor: "#f5f5f5",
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
                                    top: "5%",
                                    right: "15%",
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
                                    top: "30%",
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
                                    top: "55%",
                                    right: "5%",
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
                                    top: "80%",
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
                            backgroundImage: `url(${globe})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            borderRadius: "20px",
                            overflow: "hidden",
                            position: "relative",
                            minHeight: "400px",
                            display: "flex",
                            alignItems: "center",
                        }}
                    >
                        <Box
                            sx={{
                                position: "absolute",
                                inset: 0,
                                bgcolor: "rgba(10, 25, 47, 0.7)",
                            }}
                        />
                        <Box sx={{ position: "relative", zIndex: 1, p: { xs: 4, md: 8 }, maxWidth: "600px" }}>
                            <Box
                                sx={{
                                    bgcolor: "rgba(255, 255, 255, 0.1)",
                                    backdropFilter: "blur(10px)",
                                    borderRadius: "20px",
                                    p: 4,
                                    border: "1px solid rgba(255, 255, 255, 0.2)",
                                }}
                            >
                                <Typography variant="h4" sx={{ color: "white", fontWeight: "bold", mb: 2 }}>
                                    {checkLang(
                                        locale,
                                        "Transfer Pricing Documentation",
                                        "Dokumentasi Transfer Pricing"
                                    )}
                                </Typography>
                                <Typography sx={{ color: "#d1d5db", mb: 4 }}>
                                    {checkLang(
                                        locale,
                                        "Is more than just a requirement for compliance. Proper documentation helps your company manage tax risks, substantiate business decisions on pricing, and mitigates potential future disputes.",
                                        "Bukan sekadar pemenuhan kewajiban administrasi. Penyusunan yang tepat akan membantu perusahaan mengelola risiko pajak, menjustifikasi penentuan harga wajar, serta meminimalkan potensi sengketa di kemudian hari."
                                    )}
                                </Typography>
                                <Box sx={{ display: "flex", gap: 2 }}>
                                    <Button
                                        variant="outlined"
                                        href={route("contact")}
                                        sx={{
                                            borderColor: "white",
                                            color: "white",
                                            textTransform: "none",
                                            borderRadius: "30px",
                                            px: 3,
                                            "&:hover": { borderColor: "#ccc", bgcolor: "rgba(255,255,255,0.1)" },
                                        }}
                                    >
                                        {checkLang(locale, "Consultation Now", "Konsultasi Sekarang")}
                                    </Button>
                                    <Button
                                        variant="text"
                                        sx={{
                                            color: "white",
                                            textTransform: "none",
                                            textDecoration: "underline",
                                        }}
                                    >
                                        {checkLang(locale, "View More", "Lihat Lainnya")}
                                    </Button>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </div>
            </Box>

            {/* Challenges Section */}
            <Box sx={{ py: 8, bgcolor: "#fafafa" }}>
                <div className="container">
                    <Grid container spacing={4} alignItems="center">
                        <Grid item xs={12} md={5}>
                            <Typography
                                sx={{
                                    color: theme.palette.custom.darkBlue,
                                    fontSize: { xs: "2rem", md: "2.5rem" },
                                    fontWeight: 700,
                                    lineHeight: 1.2,
                                }}
                            >
                                {checkLang(
                                    locale,
                                    "Are You Facing These Transfer Pricing Challenges?",
                                    "Apakah Perusahaan Anda Menghadapi Tantangan Transfer Pricing Berikut?"
                                )}
                            </Typography>
                            <Box sx={{ mt: 4 }}>
                                <Button
                                    variant="outlined"
                                    href={route("contact")}
                                    sx={{
                                        borderColor: theme.palette.custom.darkBlue,
                                        color: theme.palette.custom.darkBlue,
                                        borderRadius: "30px",
                                        px: 4,
                                        py: 1,
                                        textTransform: "none",
                                        fontWeight: "bold",
                                    }}
                                >
                                    {checkLang(locale, "Consultation Now", "Konsultasi Sekarang")}
                                </Button>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={7}>
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                                {[
                                    {
                                        icon: <MdOutlineDescription size={32} />,
                                        en: "Insufficient Tax Preparedness For Maintaining Transfer Pricing Documentation",
                                        id: "Belum Menyusun Dokumen Transfer Pricing yang Dipersyaratkan",
                                    },
                                    {
                                        icon: <MdOutlineAttachMoney size={32} />,
                                        en: "Difficulty Determining Arm's Length Pricing for Affiliated Transactions",
                                        id: "Kesulitan Menentukan Harga Wajar untuk Transaksi Afiliasi",
                                    },
                                    {
                                        icon: <MdOutlineSearch size={32} />,
                                        en: "Concerned About Facing Transfer Pricing Audits or Adjustments",
                                        id: "Khawatir Menghadapi Pemeriksaan atau Koreksi Transfer Pricing",
                                    },
                                    {
                                        icon: <MdOutlineAccessTime size={32} />,
                                        en: "Limited Time and Internal Resources to Manage Transfer Pricing",
                                        id: "Keterbatasan Waktu dan Sumber Daya untuk Mengelola Transfer Pricing",
                                    },
                                ].map((item, index) => (
                                    <Box key={index} sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                                        <Box
                                            sx={{
                                                minWidth: "60px",
                                                height: "60px",
                                                bgcolor: "white",
                                                borderRadius: "15px",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
                                                color: theme.palette.custom.darkBlue,
                                            }}
                                        >
                                            {item.icon}
                                        </Box>
                                        <Typography sx={{ fontWeight: 600, color: "#333", fontSize: "1.1rem" }}>
                                            {checkLang(locale, item.en, item.id)}
                                        </Typography>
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
                        sx={{ color: "#777", mb: 1, letterSpacing: "2px", textTransform: "uppercase", fontSize: "0.9rem" }}
                    >
                        {checkLang(locale, "Ideatax's Role", "Peran Ideatax")}
                    </Typography>
                    <Typography
                        align="center"
                        sx={{
                            color: theme.palette.custom.darkBlue,
                            fontSize: { xs: "2rem", md: "2.5rem" },
                            fontWeight: 700,
                            mb: 8,
                        }}
                    >
                        {checkLang(locale, "as Your Trusted Partner", "Sebagai Partner Anda")}
                    </Typography>

                    <Grid container spacing={8}>
                        <Grid item xs={12} md={6}>
                            <Typography align="center" sx={{ color: "#777", textTransform: "uppercase", fontSize: "0.8rem", mb: 1 }}>
                                Transfer Pricing
                            </Typography>
                            <Typography align="center" sx={{ color: theme.palette.custom.darkBlue, fontSize: "1.5rem", fontWeight: "bold", mb: 6 }}>
                                Documentation
                            </Typography>

                            <Box sx={{ position: "relative", ml: { xs: 4, md: 8 } }}>
                                {/* Vertical line */}
                                <Box sx={{ position: "absolute", left: "9px", top: "10px", bottom: "10px", width: "2px", bgcolor: "#4caf50" }} />

                                {[
                                    { en: "Consultation", id: "Konsultasi", color: "#333" },
                                    { en: "Transfer Pricing Analysis", id: "Analisis Transfer Pricing", color: "#4caf50" },
                                    { en: "Benchmarking", id: "Benchmarking", color: "#4caf50" },
                                    { en: "Transfer Pricing Documentation Preparation", id: "Penyusunan Transfer Pricing Documentation", color: "#4caf50" }
                                ].map((step, idx) => (
                                    <Box key={idx} sx={{ display: "flex", alignItems: "center", mb: 6, position: "relative" }}>
                                        <Box sx={{
                                            width: "20px", height: "20px", borderRadius: "50%", bgcolor: step.color,
                                            position: "absolute", left: 0, zIndex: 2
                                        }} />
                                        <Typography sx={{ ml: 5, fontWeight: "bold", color: "#333", fontSize: "1.1rem" }}>
                                            {checkLang(locale, step.en, step.id)}
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <Typography align="center" sx={{ color: "#777", textTransform: "uppercase", fontSize: "0.8rem", mb: 1 }}>
                                Transfer Pricing
                            </Typography>
                            <Typography align="center" sx={{ color: theme.palette.custom.darkBlue, fontSize: "1.5rem", fontWeight: "bold", mb: 6 }}>
                                Audit Assistance
                            </Typography>

                            <Box sx={{ position: "relative", ml: { xs: 4, md: 8 } }}>
                                {/* Vertical line */}
                                <Box sx={{ position: "absolute", left: "9px", top: "10px", bottom: "10px", width: "2px", bgcolor: "#e0e0e0" }} />

                                {[
                                    { en: "Consultation", id: "Konsultasi", color: "#333" },
                                    { en: "Dispute Analysis", id: "Analisis Permasalahan", color: "#4caf50" },
                                    { en: "Audit Representation", id: "Pendampingan Pemeriksaan", color: "#4caf50" },
                                    { en: "Audit Resolution", id: "Penyelesaian Pemeriksaan", color: "#4caf50" }
                                ].map((step, idx) => (
                                    <Box key={idx} sx={{ display: "flex", alignItems: "center", mb: 6, position: "relative" }}>
                                        <Box sx={{
                                            width: "20px", height: "20px", borderRadius: "50%", bgcolor: step.color,
                                            position: "absolute", left: 0, zIndex: 2
                                        }} />
                                        <Typography sx={{ ml: 5, fontWeight: "bold", color: "#333", fontSize: "1.1rem" }}>
                                            {checkLang(locale, step.en, step.id)}
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>
                        </Grid>
                    </Grid>

                    <Box sx={{ textAlign: "center", mt: 4 }}>
                        <Button
                            variant="outlined"
                            href={route("contact")}
                            sx={{
                                borderColor: "#ccc",
                                color: "#555",
                                borderRadius: "30px",
                                px: 4,
                                py: 1,
                                textTransform: "none",
                                fontWeight: "bold",
                            }}
                        >
                            {checkLang(locale, "Consultation Now", "Konsultasi Sekarang")}
                        </Button>
                    </Box>
                </div>
            </Box>

            {/* Team Section */}
            <Box sx={{ py: 8, bgcolor: "#fafafa" }}>
                <div className="container">
                    <Typography sx={{ color: "#777", textTransform: "uppercase", fontSize: "0.9rem", mb: 1 }}>
                        {checkLang(locale, "Why Ideatax", "Kenapa Ideatax")}
                    </Typography>
                    <Typography sx={{ color: theme.palette.custom.darkBlue, fontSize: "2rem", fontWeight: "bold", mb: 6 }}>
                        {checkLang(locale, "Is Your Best Choice", "Adalah Pilihan Terbaik")}
                    </Typography>

                    <Grid container spacing={4} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <img src={team} alt="Ideatax Partners" style={{ width: "100%", borderRadius: "20px" }} />
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Typography sx={{ color: theme.palette.custom.darkBlue, fontSize: "1.5rem", fontWeight: "bold", mb: 2 }}>
                                Partners
                            </Typography>
                            <Typography sx={{ color: "#555", fontSize: "1.1rem", lineHeight: 1.6 }}>
                                {checkLang(
                                    locale,
                                    "We value transparency, accountability, and clear communication with you and our stakeholders. We do our best for you.",
                                    "Kami menjunjung tinggi transparansi, akuntabilitas, dan komunikasi yang jelas dengan Anda dan para pemangku kepentingan kami. Kami melakukan yang terbaik untuk Anda."
                                )}
                            </Typography>
                        </Grid>
                    </Grid>

                    <Box sx={{ textAlign: "center", mt: 8 }}>
                        <Button
                            variant="outlined"
                            href={route("contact")}
                            sx={{
                                borderColor: "#ccc",
                                color: "#555",
                                borderRadius: "30px",
                                px: 4,
                                py: 1,
                                textTransform: "none",
                                fontWeight: "bold",
                            }}
                        >
                            {checkLang(locale, "Consultation Now", "Konsultasi Sekarang")}
                        </Button>
                    </Box>
                </div>
            </Box>
        </Guest>
    );
}

export default TransferPricing;
