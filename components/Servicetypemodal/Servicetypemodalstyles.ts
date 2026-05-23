import { StyleSheet } from "react-native";

export const GOLD = "#B8892A";
export const GOLD_BG = "#B8892A14";

export const serviceTypeModalStyles = StyleSheet.create({

    /* ── MODAL BACKDROP ── */
    backdrop: {
        flex: 1,
        backgroundColor: "rgba(18,12,10,0.52)",
        justifyContent: "flex-end",
    },

    /* ── BOTTOM SHEET ── */
    sheet: {
        backgroundColor: "#FFFFFF",
        borderTopLeftRadius: 26,
        borderTopRightRadius: 26,
        paddingBottom: 34,
    },

    /* drag handle */
    handleRow: {
        alignItems: "center",
        paddingTop: 12,
        paddingBottom: 4,
    },
    handle: {
        width: 40,
        height: 4,
        backgroundColor: "#E8E4DE",
        borderRadius: 2,
    },

    /* header */
    header: {
        paddingHorizontal: 20,
        paddingTop: 6,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#F0EDE8",
    },
    title: {
        fontSize: 19,
        fontWeight: "800",
        color: "#18120A",
        letterSpacing: -0.3,
    },
    subtitle: {
        fontSize: 13,
        color: "#9A9080",
        marginTop: 4,
        lineHeight: 18,
    },

    /* options list */
    optionsList: {
        paddingHorizontal: 20,
        paddingTop: 16,
        gap: 12,
    },

    /* single option card */
    optionCard: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
        borderRadius: 18,
        borderWidth: 1.5,
        borderColor: "#EEEBE6",
        padding: 16,
        backgroundColor: "#FFFFFF",
    },
    optionCardActive: {
        borderColor: GOLD,
        backgroundColor: "#FDFBF8",
    },

    /* icon pill */
    optionIcon: {
        width: 54,
        height: 54,
        borderRadius: 16,
        backgroundColor: "#F3F0EB",
        justifyContent: "center",
        alignItems: "center",
    },
    optionIconActive: {
        backgroundColor: GOLD_BG,
    },

    /* text block */
    optionBody: {
        flex: 1,
    },
    optionTitle: {
        fontSize: 15,
        fontWeight: "800",
        color: "#18120A",
    },
    optionDesc: {
        fontSize: 12,
        color: "#9A9080",
        marginTop: 3,
        lineHeight: 17,
    },

    /* badge below description */
    optionBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        alignSelf: "flex-start",
        marginTop: 7,
        paddingHorizontal: 9,
        paddingVertical: 3,
        borderRadius: 7,
    },
    optionBadgeGreen: {
        backgroundColor: "#E6F5EC",
    },
    optionBadgeAmber: {
        backgroundColor: "#FAEEDA",
    },
    optionBadgeTxtGreen: {
        fontSize: 10,
        fontWeight: "700",
        color: "#2A7A4B",
    },
    optionBadgeTxtAmber: {
        fontSize: 10,
        fontWeight: "700",
        color: "#854F0B",
    },

    /* radio indicator */
    radio: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: "#EEEBE6",
        justifyContent: "center",
        alignItems: "center",
        flexShrink: 0,
    },
    radioActive: {
        borderColor: GOLD,
        backgroundColor: GOLD,
    },

    /* location strip */
    locStrip: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginHorizontal: 20,
        marginTop: 16,
        marginBottom: 14,
        backgroundColor: "#F7F5F2",
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 11,
    },
    locStripLabel: {
        fontSize: 11,
        color: "#9A9080",
    },
    locStripAddr: {
        fontSize: 13,
        fontWeight: "700",
        color: "#18120A",
        marginTop: 1,
    },

    /* CTA */
    ctaBtn: {
        marginHorizontal: 20,
        height: 44,
        borderRadius: 16,
    },
    ctaTxt: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "800",
        letterSpacing: 0.2,
    },
    ctaArrow: {
        width: 28,
        height: 28,
        borderRadius: 8,
        backgroundColor: "rgba(255,255,255,0.2)",
        justifyContent: "center",
        alignItems: "center",
    },
});