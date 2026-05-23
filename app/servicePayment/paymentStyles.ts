import { StyleSheet } from "react-native";

export const GOLD = "#B8892A";
export const GOLD_BG = "#B8892A14";

export const paymentStyles = StyleSheet.create({

    root: { flex: 1 },

    /* NAV */
    secureBadge: {
        flexDirection: "row", alignItems: "center", gap: 5,
        backgroundColor: "#E6F5EC", paddingHorizontal: 10,
        paddingVertical: 4, borderRadius: 8,
    },
    secureBadgeTxt: { fontSize: 11, fontWeight: "700", color: "#2A7A4B" },

    scrollContent: { padding: 16, paddingBottom: 40, gap: 16 },

    /* SECTION LABEL */
    sectionLabel: {
        fontSize: 10, fontWeight: "700", color: "#9A9080",
        letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 10,
    },

    /* SERVICE CARD */
    serviceCard: {
        backgroundColor: "#FFFFFF", borderRadius: 18,
        borderWidth: 1, borderColor: "#EEEBE6", overflow: "hidden",
    },
    serviceRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14 },
    serviceIcon: {
        width: 46, height: 46, borderRadius: 14,
        justifyContent: "center", alignItems: "center", flexShrink: 0,
    },
    serviceBody: { flex: 1 },
    serviceName: { fontSize: 14, fontWeight: "800", color: "#18120A" },
    serviceMeta: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 5 },
    serviceCatBadge: { backgroundColor: GOLD_BG, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
    serviceCatTxt: { fontSize: 10, fontWeight: "700", color: GOLD },
    serviceDur: { flexDirection: "row", alignItems: "center", gap: 3 },
    serviceDurTxt: { fontSize: 11, color: "#9A9080" },
    servicePrice: { fontSize: 17, fontWeight: "800", color: GOLD, letterSpacing: -0.3 },
    serviceDivider: { height: 1, backgroundColor: "#F3F0EB", marginHorizontal: 14 },
    serviceFooter: {
        flexDirection: "row", justifyContent: "space-between",
        alignItems: "center", paddingHorizontal: 14, paddingVertical: 9,
    },
    serviceMrp: { fontSize: 11, color: "#9A9080", textDecorationLine: "line-through" },
    saveBadge: {
        flexDirection: "row", alignItems: "center", gap: 4,
        backgroundColor: "#E6F5EC", paddingHorizontal: 8,
        paddingVertical: 3, borderRadius: 7,
    },
    saveBadgeTxt: { fontSize: 10, fontWeight: "700", color: "#2A7A4B" },

    /* BOOKING DETAILS */
    infoCard: {
        backgroundColor: "#FFFFFF", borderRadius: 18,
        borderWidth: 1, borderColor: "#EEEBE6", padding: 14,
    },
    infoRow: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
    infoIcon: {
        width: 36, height: 36, borderRadius: 10,
        backgroundColor: "#F3F0EB",
        justifyContent: "center", alignItems: "center", flexShrink: 0,
    },
    infoLabel: { fontSize: 11, color: "#9A9080" },
    infoVal: { fontSize: 13, fontWeight: "700", color: "#18120A", marginTop: 2 },
    infoBadge: {
        flexDirection: "row", alignItems: "center", gap: 4,
        alignSelf: "flex-start", marginTop: 5,
        paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6,
        backgroundColor: GOLD_BG,
    },
    infoBadgeTxt: { fontSize: 10, fontWeight: "700", color: "#854F0B" },
    infoDivider: { height: 1, backgroundColor: "#F3F0EB", marginVertical: 12 },

    /* PROMO */
    promoRow: {
        flexDirection: "row", alignItems: "center", gap: 12,
        backgroundColor: "#FFFFFF", borderRadius: 14,
        borderWidth: 1, borderColor: "#EEEBE6", padding: 12,
    },
    promoIcon: {
        width: 36, height: 36, borderRadius: 10,
        backgroundColor: GOLD_BG,
        justifyContent: "center", alignItems: "center",
    },
    promoTxt: { flex: 1, fontSize: 13, color: "#9A9080" },

    /* BILL */
    billCard: {
        backgroundColor: "#FFFFFF", borderRadius: 18,
        borderWidth: 1, borderColor: "#EEEBE6", padding: 16,
    },
    billRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 5 },
    billLabel: { fontSize: 13, color: "#9A9080" },
    billVal: { fontSize: 13, fontWeight: "600", color: "#18120A" },
    billGreen: { color: "#2A7A4B" },
    billDivider: { height: 1, backgroundColor: "#F3F0EB", marginVertical: 10 },
    billTotalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    billTotalLabel: { fontSize: 15, fontWeight: "800", color: "#18120A" },
    billTotalAmt: { fontSize: 24, fontWeight: "800", color: "#18120A", letterSpacing: -0.5 },

    /* TRUST */
    trustRow: { flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 20, paddingVertical: 2 },
    trustItem: { flexDirection: "row", alignItems: "center", gap: 5 },
    trustTxt: { fontSize: 11, color: "#9A9080" },

    /* PAY BUTTON */
    payBtn: {
        flexDirection: "row", alignItems: "center",
        justifyContent: "center", gap: 14,
        backgroundColor: GOLD, height: 56, borderRadius: 16, marginBottom: 8,
    },
    payLeft: { alignItems: "flex-start" },
    payLabel: { fontSize: 11, color: "rgba(255,255,255,0.7)", fontWeight: "500" },
    payAmt: { fontSize: 18, fontWeight: "800", color: "#FFFFFF", letterSpacing: -0.4 },
    payDivider: { width: 1, height: 28, backgroundColor: "rgba(255,255,255,0.25)" },
    payRight: { flexDirection: "row", alignItems: "center", gap: 8 },
    payTxt: { fontSize: 15, fontWeight: "800", color: "#FFFFFF" },
    payArrow: {
        width: 30, height: 30, borderRadius: 9,
        backgroundColor: "rgba(255,255,255,0.2)",
        justifyContent: "center", alignItems: "center",
    },

    /* RAZORPAY FOOTER */
    rzpRow: { flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 5 },
    rzpTxt: { fontSize: 11, color: "#9A9080" },
    rzpLogo: { fontSize: 12, fontWeight: "800", color: "#072654" },
    rzpLogoBlue: { color: "#3395FF" },
});