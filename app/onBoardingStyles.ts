import { StyleSheet, Platform, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

const PANEL_HEIGHT = height * 0.55;

export const styles = StyleSheet.create({

    // ── Root ─────────────────────────────────────
    container: {
        flex: 1,
        backgroundColor: "#FAFAF8",   // warm off-white — never pure #FFF
    },

    // ── Panel ────────────────────────────────────
    panelWrapper: {
        height: PANEL_HEIGHT,
        width,
        overflow: "hidden",
    },
    panelSlide: {
        width,
        height: PANEL_HEIGHT,
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
    },

    // Soft pastel glow blob
    glowCircle: {
        position: "absolute",
        width: 300,
        height: 300,
        borderRadius: 150,
        opacity: 0.35,          // higher than dark theme — tinted blobs read better on light
    },

    // Dot-grid texture overlay
    dotGrid: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        flexDirection: "row",
        flexWrap: "wrap",
        opacity: 0.18,
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
    gridDot: {
        width: (width - 32) / 8 - 6,
        height: (width - 32) / 8 - 6,
        margin: 3,
        borderRadius: 100,
    },

    // Floating ambient icons
    floaterText: {
        position: "absolute",
        fontSize: 28,
        top: 0,
    },

    // Hero icon card
    heroIconWrapper: {
        width: 134,
        height: 134,
        borderRadius: 40,
        borderWidth: 1.5,
        alignItems: "center",
        justifyContent: "center",
        ...Platform.select({
            ios: {
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.10,
                shadowRadius: 20,
            },
            android: { elevation: 8 },
        }),
    },
    heroIcon: {
        fontSize: 58,
        zIndex: 2,
    },
    iconRing: {
        position: "absolute",
        width: 158,
        height: 158,
        borderRadius: 50,
        borderWidth: 1,
        opacity: 0.4,
    },
    iconRing2: {
        position: "absolute",
        width: 188,
        height: 188,
        borderRadius: 60,
        borderWidth: 0.5,
        opacity: 0.2,
    },

    // Diagonal overlap into drawer
    diagonalCut: {
        position: "absolute",
        bottom: -20,
        left: -20,
        right: -20,
        height: 60,
        transform: [{ rotate: "-2.5deg" }],
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
    },

    // Skip button — light glass style
    skipButton: {
        position: "absolute",
        top: Platform.OS === "ios" ? 54 : 34,
        right: 22,
        paddingVertical: 6,
        paddingHorizontal: 14,
        borderRadius: 20,
        backgroundColor: "rgba(255,255,255,0.65)",
        borderWidth: 1,
        borderColor: "rgba(0,0,0,0.08)",
        zIndex: 10,
    },
    skipText: {
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 2,
    },

    // Step counter
    stepCounter: {
        position: "absolute",
        top: Platform.OS === "ios" ? 56 : 36,
        left: 22,
        flexDirection: "row",
        alignItems: "baseline",
        zIndex: 10,
    },
    stepNum: {
        fontSize: 18,
        fontWeight: "900",
        fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    },
    stepTotal: {
        fontSize: 13,
        color: "rgba(0,0,0,0.28)",
        fontWeight: "600",
    },

    // ── Drawer ───────────────────────────────────
    drawer: {
        flex: 1,
        backgroundColor: "#FAFAF8",
        paddingHorizontal: 28,
        paddingTop: 32,
        paddingBottom: Platform.OS === "ios" ? 36 : 24,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        marginTop: -28,
        ...Platform.select({
            ios: {
                shadowColor: "#A09070",
                shadowOffset: { width: 0, height: -6 },
                shadowOpacity: 0.10,
                shadowRadius: 16,
            },
            android: { elevation: 12 },
        }),
    },

    // Badge pill
    badge: {
        alignSelf: "flex-start",
        paddingVertical: 5,
        paddingHorizontal: 12,
        borderRadius: 6,
        borderWidth: 1,
        marginBottom: 14,
    },
    badgeText: {
        fontSize: 10,
        fontWeight: "800",
        letterSpacing: 2.5,
    },

    // Title — dark charcoal on cream background
    title: {
        fontSize: 28,
        fontWeight: "900",
        color: "#1A1612",           // warm near-black, not pure #000
        lineHeight: 36,
        fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
        marginBottom: 10,
    },

    // Accent rule
    accentLine: {
        width: 36,
        height: 3,
        borderRadius: 2,
        marginBottom: 14,
    },

    // Subtitle
    subtitle: {
        fontSize: 14,
        color: "#7A746A",           // warm medium grey — not cold #666
        lineHeight: 22,
        letterSpacing: 0.3,
        marginBottom: "auto" as any,
    },

    // CTA row
    ctaRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 28,
    },

    dots: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    dot: {
        height: 6,
        borderRadius: 3,
    },

    ctaBtn: {
        paddingVertical: 14,
        paddingHorizontal: 28,
        borderRadius: 14,
        ...Platform.select({
            ios: {
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.30,
                shadowRadius: 12,
            },
            android: { elevation: 8 },
        }),
    },
    ctaBtnText: {
        color: "#FFFFFF",
        fontSize: 13,
        fontWeight: "900",
        letterSpacing: 2,
    },
});