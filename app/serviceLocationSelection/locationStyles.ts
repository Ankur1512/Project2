import { StyleSheet } from "react-native";

export const GOLD    = "#B8892A";
export const GOLD_BG = "#B8892A14";

export const locationStyles = StyleSheet.create({

    /* ── ROOT ── */
    root: {
        flex: 1,
        // backgroundColor: "#F7F5F2",
    },

    /* ── MAP PREVIEW ZONE ── */
    mapZone: {
        width: "100%",
        height: 200,
        backgroundColor: "#E8E4DE",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
    },
    mapImage: {
        width: "100%",
        height: "100%",
    },
    pinWrapper: {
        position: "absolute",
        alignItems: "center",
    },
    pinHead: {
        width: 44,
        height: 44,
        backgroundColor: GOLD,
        borderRadius: 22,
        borderBottomRightRadius: 0,
        transform: [{ rotate: "-45deg" }],
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 3,
        borderColor: "#FFFFFF",
    },
    pinShadow: {
        width: 10,
        height: 10,
        backgroundColor: GOLD,
        borderRadius: 5,
        marginTop: 2,
        opacity: 0.4,
    },
    mapBadge: {
        position: "absolute",
        bottom: 12,
        alignSelf: "center",
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        paddingHorizontal: 14,
        paddingVertical: 7,
        borderWidth: 1,
        borderColor: "#EEEBE6",
    },
    mapBadgeTxt: {
        fontSize: 12,
        fontWeight: "700",
        color: "#18120A",
    },

    /* ── BODY SCROLL ── */
    body: {
        flex: 1,
        backgroundColor: "#F7F5F2",
    },
    bodyContent: {
        padding: 18,
        paddingBottom: 40,
    },

    /* ── SEARCH BAR ── */
    searchBox: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#EEEBE6",
        paddingHorizontal: 14,
        height: 50,
        marginBottom: 14,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        color: "#18120A",
    },

    /* ── GPS BUTTON ── */
    gpsBtn: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        borderWidth: 1.5,
        borderColor: GOLD,
        padding: 14,
        marginBottom: 22,
    },
    gpsIcon: {
        width: 44,
        height: 44,
        borderRadius: 13,
        backgroundColor: GOLD_BG,
        justifyContent: "center",
        alignItems: "center",
    },
    gpsTextBlock: {
        flex: 1,
    },
    gpsTitle: {
        fontSize: 14,
        fontWeight: "800",
        color: GOLD,
    },
    gpsSub: {
        fontSize: 11,
        color: "#9A9080",
        marginTop: 2,
    },

    /* ── SECTION LABEL ── */
    sectionLabel: {
        fontSize: 11,
        fontWeight: "700",
        color: "#9A9080",
        letterSpacing: 1.5,
        textTransform: "uppercase",
        marginBottom: 10,
    },

    /* ── LOCATION ITEM ── */
    locItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#EEEBE6",
        padding: 14,
        marginBottom: 8,
    },
    locItemActive: {
        borderWidth: 1.5,
        borderColor: GOLD,
        backgroundColor: "#FDFBF8",
    },
    locDot: {
        width: 38,
        height: 38,
        borderRadius: 11,
        backgroundColor: "#F3F0EB",
        justifyContent: "center",
        alignItems: "center",
    },
    locDotActive: {
        backgroundColor: GOLD_BG,
    },
    locInfo: {
        flex: 1,
    },
    locName: {
        fontSize: 14,
        fontWeight: "700",
        color: "#18120A",
    },
    locAddr: {
        fontSize: 11,
        color: "#9A9080",
        marginTop: 2,
    },
    locCheck: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: GOLD,
        justifyContent: "center",
        alignItems: "center",
    },
    locRadio: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: "#EEEBE6",
    },

    /* ── CONFIRM BUTTON ── */
    confirmBtn: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        backgroundColor: GOLD,
        height: 54,
        borderRadius: 16,
        marginTop: 8,
    },
    confirmTxt: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "800",
        letterSpacing: 0.2,
    },
    confirmArrow: {
        width: 28,
        height: 28,
        borderRadius: 8,
        backgroundColor: "rgba(255,255,255,0.2)",
        justifyContent: "center",
        alignItems: "center",
    },

    /* ── LOADING OVERLAY (shown while fetching GPS) ── */
    loadingOverlay: {
        position: "absolute",
        inset: 0,
        backgroundColor: "rgba(247,245,242,0.85)",
        justifyContent: "center",
        alignItems: "center",
        gap: 12,
    },
    loadingTxt: {
        fontSize: 14,
        fontWeight: "600",
        color: GOLD,
    },
});