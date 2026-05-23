import { Dimensions, StyleSheet } from "react-native";

const { width } = Dimensions.get("window");

export const GOLD     = "#B8892A";
export const GOLD_BG  = "#B8892A14";

export const bookedServicesStyles = StyleSheet.create({

    /* ── ROOT ── */
    root: {
        flex: 1,
        // backgroundColor: "#F7F5F2",
    },

    /* ── SUMMARY BAR (3 stat pills) ── */
    summaryBar: {
        flexDirection: "row",
        gap: 10,
        paddingHorizontal: 18,
        paddingVertical: 14,
        backgroundColor: "#FFFFFF",
        borderBottomWidth: 1,
        borderBottomColor: "#EEEBE6",
    },
    stat: {
        flex: 1,
        backgroundColor: "#F7F5F2",
        borderRadius: 12,
        paddingVertical: 10,
        paddingHorizontal: 12,
    },
    statLabel: {
        fontSize: 11,
        color: "#9A9080",
        fontWeight: "500",
        marginBottom: 4,
    },
    statValue: {
        fontSize: 17,
        fontWeight: "800",
        color: "#18120A",
    },
    statValueGold: {
        fontSize: 17,
        fontWeight: "800",
        color: GOLD,
    },

    /* ── FLAT LIST CONTENT ── */
    content: {
        padding: 16,
        paddingBottom: 260,   // room for the tall bottom panel
    },

    /* ── SERVICE CARD ── */
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "#EEEBE6",
        marginBottom: 14,
        overflow: "hidden",
    },

    /* card top row */
    cardTop: {
        flexDirection: "row",
        alignItems: "flex-start",
        padding: 14,
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 14,
    },
    details: {
        flex: 1,
        marginLeft: 13,
    },
    name: {
        fontSize: 15,
        fontWeight: "800",
        color: "#18120A",
        letterSpacing: -0.2,
    },
    categoryBadge: {
        alignSelf: "flex-start",
        backgroundColor: GOLD_BG,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 7,
        marginTop: 5,
    },
    categoryTxt: {
        fontSize: 11,
        fontWeight: "700",
        color: GOLD,
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginTop: 8,
    },
    metaPill: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        backgroundColor: "#F3F0EB",
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 7,
    },
    metaTxt: {
        fontSize: 11,
        color: "#9A9080",
        fontWeight: "500",
    },
    price: {
        fontSize: 19,
        fontWeight: "800",
        color: GOLD,
        marginTop: 8,
        letterSpacing: -0.5,
    },

    removeBtn: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: "#FFF1F1",
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 8,
        marginTop: 2,
        flexShrink: 0,
    },

    /* card footer — discount row */
    cardDivider: {
        height: 1,
        backgroundColor: "#F3F0EB",
        marginHorizontal: 14,
    },
    cardFooter: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 14,
        paddingVertical: 10,
    },
    discountTag: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        backgroundColor: "#E6F5EC",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    discountTxt: {
        fontSize: 11,
        fontWeight: "700",
        color: "#2A7A4B",
    },
    mrpTxt: {
        fontSize: 12,
        color: "#9A9080",
        textDecorationLine: "line-through",
    },

    /* ── BOTTOM PANEL ── */
    bottomPanel: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#FFFFFF",
        borderTopWidth: 1,
        borderTopColor: "#EEEBE6",
        paddingHorizontal: 18,
        paddingTop: 16,
        paddingBottom: 32,
    },

    /* promo code row */
    promoRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        backgroundColor: "#F7F5F2",
        borderRadius: 12,
        padding: 12,
        marginBottom: 16,
    },
    promoIcon: {
        width: 32,
        height: 32,
        borderRadius: 9,
        backgroundColor: GOLD_BG,
        justifyContent: "center",
        alignItems: "center",
    },
    promoTxt: {
        flex: 1,
        fontSize: 13,
        color: "#9A9080",
    },

    /* bill summary rows */
    billRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 4,
    },
    billLabel: {
        fontSize: 13,
        color: "#9A9080",
    },
    billValue: {
        fontSize: 13,
        fontWeight: "600",
        color: "#18120A",
    },
    billValueGreen: {
        fontSize: 13,
        fontWeight: "600",
        color: "#2A7A4B",
    },
    billDivider: {
        height: 1,
        backgroundColor: "#F3F0EB",
        marginVertical: 10,
    },

    /* total */
    totalRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
    },
    totalLabel: {
        fontSize: 15,
        fontWeight: "700",
        color: "#18120A",
    },
    totalAmt: {
        fontSize: 24,
        fontWeight: "800",
        color: "#18120A",
        letterSpacing: -0.5,
    },

    /* CTA button */
    continueBtn: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        backgroundColor: GOLD,
        height: 54,
        borderRadius: 16,
    },
    continueTxt: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "800",
        letterSpacing: 0.2,
    },
    continueArrow: {
        width: 28,
        height: 28,
        borderRadius: 8,
        backgroundColor: "rgba(255,255,255,0.2)",
        justifyContent: "center",
        alignItems: "center",
    },
});