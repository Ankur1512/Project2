import { StyleSheet } from "react-native";

export const GOLD = "#B8892A";
export const GOLD_BG = "#B8892A14";

export const shopSelectorStyles = StyleSheet.create({

    root: { flex: 1, backgroundColor: "#F7F5F2" },

    /* ── SEARCH BAR ── */
    searchBar: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingHorizontal: 16,
        paddingVertical: 10,
        backgroundColor: "#FFFFFF",
        borderBottomWidth: 1,
        borderBottomColor: "#EEEBE6",
    },
    searchBox: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        backgroundColor: "#F7F5F2",
        borderRadius: 11,
        paddingHorizontal: 12,
        height: 42,
    },
    searchInput: { flex: 1, fontSize: 13, color: "#18120A" },
    filterBtn: {
        width: 42, height: 42,
        borderRadius: 11,
        backgroundColor: "#F7F5F2",
        justifyContent: "center", alignItems: "center",
    },

    /* ── FILTER CHIPS ── */
    chipsOuter: {
        backgroundColor: "#FFFFFF",
        borderBottomWidth: 1,
        borderBottomColor: "#EEEBE6",
    },
    chipsContent: { paddingHorizontal: 16, paddingVertical: 12, gap: 8 },
    chip: {
        flexDirection: "row", alignItems: "center", gap: 5,
        paddingHorizontal: 13, height: 34, borderRadius: 20,
        backgroundColor: "#F3F0EB",
    },
    chipActive: { backgroundColor: GOLD },
    chipTxt: { fontSize: 12, fontWeight: "600", color: "#9A9080" },
    chipTxtActive: { color: "#FFFFFF" },

    /* ── LIST ── */
    listContent: { padding: 14, paddingBottom: 100 },
    sectionLabel: {
        fontSize: 10, fontWeight: "700", color: "#9A9080",
        letterSpacing: 1.5, textTransform: "uppercase",
        marginBottom: 10,
    },

    /* ── SHOP CARD ── */
    shopCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#EEEBE6",
        overflow: "hidden",
        marginBottom: 10,
    },
    shopCardSelected: {
        borderWidth: 1.5,
        borderColor: GOLD,
    },
    shopTop: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 12,
        padding: 13,
        paddingBottom: 10,
    },
    shopThumb: {
        width: 62, height: 62,
        borderRadius: 14,
        justifyContent: "center", alignItems: "center",
        flexShrink: 0,
    },
    shopBody: { flex: 1 },
    shopName: { fontSize: 14, fontWeight: "800", color: "#18120A" },
    shopAddr: { fontSize: 11, color: "#9A9080", marginTop: 3 },
    pillsRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 7, flexWrap: "wrap" },
    pill: {
        flexDirection: "row", alignItems: "center", gap: 4,
        paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6,
    },
    pillRating: { backgroundColor: "#FFF3CD" },
    pillRatingTxt: { fontSize: 10, fontWeight: "600", color: "#633806" },
    pillDist: { backgroundColor: "#F3F0EB" },
    pillDistTxt: { fontSize: 10, fontWeight: "600", color: "#5F5E5A" },
    pillOpen: { backgroundColor: "#E6F5EC" },
    pillOpenTxt: { fontSize: 10, fontWeight: "600", color: "#27500A" },

    /* radio */
    radio: {
        width: 24, height: 24,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: "#EEEBE6",
        justifyContent: "center", alignItems: "center",
        flexShrink: 0,
        marginTop: 2,
    },
    radioActive: { backgroundColor: GOLD, borderColor: GOLD },

    /* card divider + footer */
    cardDivider: { height: 1, backgroundColor: "#F3F0EB", marginHorizontal: 13 },
    shopFooter: {
        flexDirection: "row",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 6,
        padding: 9,
        paddingHorizontal: 13,
    },
    footerLabel: { fontSize: 11, color: "#9A9080" },
    svcTag: {
        backgroundColor: GOLD_BG,
        paddingHorizontal: 8, paddingVertical: 3,
        borderRadius: 6,
    },
    svcTagTxt: { fontSize: 10, fontWeight: "600", color: "#854F0B" },

    /* ── BOTTOM CTA ── */
    bottomCta: {
        position: "absolute",
        bottom: 0, left: 0, right: 0,
        backgroundColor: "#FFFFFF",
        borderTopWidth: 1,
        borderTopColor: "#EEEBE6",
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 28,
    },
    ctaBtn: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        backgroundColor: GOLD,
        height: 54,
        borderRadius: 15,
    },
    ctaLeft: { alignItems: "flex-start" },
    ctaLabel: { fontSize: 10, color: "rgba(255,255,255,0.7)", fontWeight: "500" },
    ctaValue: { fontSize: 14, fontWeight: "800", color: "#FFFFFF" },
    ctaDivider: { width: 1, height: 24, backgroundColor: "rgba(255,255,255,0.25)" },
    ctaRight: { flexDirection: "row", alignItems: "center", gap: 7 },
    ctaTxt: { fontSize: 14, fontWeight: "800", color: "#FFFFFF" },
    ctaArrow: {
        width: 28, height: 28,
        borderRadius: 8,
        backgroundColor: "rgba(255,255,255,0.2)",
        justifyContent: "center", alignItems: "center",
    },

    /* empty state */
    emptyState: { alignItems: "center", paddingVertical: 40 },
    emptyTxt: { fontSize: 14, fontWeight: "700", color: "#18120A", marginTop: 12 },
    emptySub: { fontSize: 12, color: "#9A9080", marginTop: 4 },
});