import { Dimensions, StyleSheet } from "react-native";

const GOLD = "#B8892A";
const GOLD_BG = "#B8892A14";

const { width: SW } = Dimensions.get("window");

const bg = "#FAF8F5";
const surface = "#FFFFFF";
const text = "#1A1108";
const textSub = "#9A9080";
const border = "#EDE9E2";
const chipBg = "#EDE9E2";

export const mkStyles = () =>
    StyleSheet.create({

        /* ─── ROOT ─── */
        root: { flex: 1, backgroundColor: bg },
        listContent: { paddingBottom: 40 },

        /* ─── SEARCH ─── */
        studioRow: {
            paddingHorizontal: 18,
            paddingTop: 12,
            paddingBottom: 0,
            backgroundColor: bg,
        },
        searchBar: {
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            backgroundColor: surface,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: border,
            paddingHorizontal: 14,
            height: 48,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.04,
            shadowRadius: 6,
            elevation: 2,
        },
        searchInput: {
            flex: 1,
            fontSize: 14,
            color: text,
        },

        /* ─── CHIPS ─── */
        chipsOuter: {
            backgroundColor: bg,
            borderBottomWidth: 1,
            borderBottomColor: border,
        },
        chipsContent: {
            paddingHorizontal: 18,
            paddingVertical: 12,
            gap: 8,
        },
        chip: {
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
            paddingHorizontal: 14,
            height: 38,
            borderRadius: 20,
            backgroundColor: chipBg,
            flexShrink: 0,
        },
        chipActive: { backgroundColor: GOLD },
        chipTxt: { fontSize: 12, fontWeight: "600", color: textSub },
        chipTxtA: { color: "#FFF" },

        /* ─── SECTION HEADING ─── */
        sectionHead: {
            paddingHorizontal: 18,
            paddingTop: 18,
            paddingBottom: 10,
        },
        sectionTitle: {
            fontSize: 22,
            fontWeight: "800",
            color: text,
            letterSpacing: -0.4,
        },
        sectionSub: { fontSize: 12, color: textSub, marginTop: 3 },

        /* ─── GRID ─── */
        gridRow: { paddingHorizontal: 18, marginBottom: 14 },

        /* ─── CARD ─── */
        card: {
            backgroundColor: surface,
            borderRadius: 20,
            overflow: "hidden",
            borderWidth: 1,
            borderColor: border,
            // shadowColor: "#1A1108",
            // shadowOffset: { width: 0, height: 4 },
            // shadowOpacity: 0.06,
            // shadowRadius: 12,
            // elevation: 3,
        },

        /* image area */
        cardImgBox: {
            width: "100%",
            height: 180,
            backgroundColor: "#F0EBE2",
        },
        cardImage: {
            width: "100%",
            height: "100%",
        },

        /* popular badge */
        popularBadge: {
            position: "absolute",
            top: 10,
            left: 10,
            backgroundColor: GOLD,
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 8,
        },
        popularTxt: {
            fontSize: 9,
            fontWeight: "800",
            color: "#FFF",
            letterSpacing: 1.2,
            textTransform: "uppercase",
        },

        /* like button */
        likeBtn: {
            position: "absolute",
            top: 10,
            right: 10,
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: "rgba(255,255,255,0.92)",
            justifyContent: "center",
            alignItems: "center",
        },

        /* rating + duration pills overlaid on image bottom */
        imgOverlay: {
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 52,
            // gradient-like fade via a dark bg layer — no gradients allowed in RN bg
            backgroundColor: "transparent",
            flexDirection: "row",
            alignItems: "flex-end",
            paddingHorizontal: 10,
            paddingBottom: 10,
            gap: 7,
        },
        imgOverlayBg: {
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 70,
            backgroundColor: "rgba(26,17,8,0.45)",
        },
        ratingPill: {
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
            backgroundColor: "rgba(255,255,255,0.2)",
            paddingHorizontal: 9,
            paddingVertical: 4,
            borderRadius: 20,
        },
        ratingPillTxt: {
            fontSize: 11,
            fontWeight: "700",
            color: "#FFFFFF",
        },
        durPill: {
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
            backgroundColor: "rgba(255,255,255,0.15)",
            paddingHorizontal: 9,
            paddingVertical: 4,
            borderRadius: 20,
        },
        durPillTxt: {
            fontSize: 11,
            color: "rgba(255,255,255,0.92)",
        },

        /* card body */
        cardBody: {
            padding: 14,
        },
        cardName: {
            fontSize: 15,
            fontWeight: "800",
            color: text,
            letterSpacing: -0.2,
        },
        catBadge: {
            alignSelf: "flex-start",
            backgroundColor: "#F5F0E8",
            paddingHorizontal: 9,
            paddingVertical: 3,
            borderRadius: 6,
            marginTop: 5,
        },
        catBadgeTxt: {
            fontSize: 10,
            fontWeight: "700",
            color: "#7A5A1A",
        },
        cardDesc: {
            fontSize: 12,
            color: textSub,
            marginTop: 7,
            lineHeight: 17,
        },
        saveBadge: {
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
            alignSelf: "flex-start",
            backgroundColor: "#E6F5EC",
            paddingHorizontal: 8,
            paddingVertical: 3,
            borderRadius: 6,
            marginTop: 7,
        },
        saveBadgeTxt: {
            fontSize: 10,
            fontWeight: "700",
            color: "#27500A",
        },

        /* card meta row — now in image overlay, keeping for compat */
        cardMeta: { flexDirection: "row", alignItems: "center", gap: 10 },
        metaItem: { flexDirection: "row", alignItems: "center", gap: 3 },
        metaTxt: { fontSize: 10, color: textSub, fontWeight: "500" },
        ratingVal: { fontSize: 10, color: text, fontWeight: "700" },

        /* price + book */
        priceRow: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 12,
        },
        priceGroup: { flexDirection: "row", alignItems: "baseline", gap: 5 },
        priceMain: {
            fontSize: 20,
            fontWeight: "800",
            color: GOLD,
            letterSpacing: -0.5,
        },
        priceMrp: {
            fontSize: 11,
            color: "#B0A898",
            textDecorationLine: "line-through",
        },
        bookBtn: {
            backgroundColor: text,       // dark charcoal — premium feel
            paddingHorizontal: 18,
            paddingVertical: 10,
            borderRadius: 11,
        },
        bookTxt: {
            fontSize: 12,
            fontWeight: "700",
            color: "#FFF",
            letterSpacing: 0.2,
        },
    });