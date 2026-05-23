import { C } from '@/constants/Colors'
import { StyleSheet, Platform } from 'react-native'


export default StyleSheet.create({

    // ── Root ──────────────────────────────────────
    safe: {
        flex: 1,
        backgroundColor: C.bg,
    },
    scroll: {
        paddingBottom: 24,
    },

    // ── Header ────────────────────────────────────
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: Platform.OS === 'ios' ? 6 : 12,
        paddingBottom: 12,
        backgroundColor: C.surface,
        borderBottomWidth: 1,
        borderBottomColor: C.faint,
    },
    backBtn: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: C.softBg,
        borderWidth: 1,
        borderColor: C.border,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 17,
        color: C.ink,
        letterSpacing: 0.3,
    },

    // ── Hero ──────────────────────────────────────
    hero: {
        // backgroundColor: C.surface,
        alignItems: 'center',
        paddingTop: 30,
        paddingBottom: 24,
        paddingHorizontal: 24,
        borderBottomWidth: 1,
        borderBottomColor: C.faint,
        marginBottom: 20,
    },
    heroIconWrapper: {
        width: 80,
        height: 80,
        borderRadius: 26,
        backgroundColor: C.goldSoft,
        borderWidth: 1.5,
        borderColor: C.goldBorder,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        position: 'relative',
        ...Platform.select({
            ios: {
                shadowColor: C.gold,
                shadowOffset: { width: 0, height: 5 },
                shadowOpacity: 0.20,
                shadowRadius: 12,
            },
            android: { elevation: 6 },
        }),
    },
    heroRing1: {
        position: 'absolute',
        width: 96,
        height: 96,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: C.goldBorder,
        opacity: 0.35,
    },
    heroRing2: {
        position: 'absolute',
        width: 116,
        height: 116,
        borderRadius: 36,
        borderWidth: 0.5,
        borderColor: C.goldBorder,
        opacity: 0.18,
    },
    heroTitle: {
        fontSize: 22,
        color: C.ink,
        letterSpacing: 0.3,
        marginBottom: 10,
        textAlign: 'center',
    },
    goldBar: {
        width: 36,
        height: 3,
        borderRadius: 2,
        backgroundColor: C.gold,
        marginBottom: 12,
    },
    heroSub: {
        fontSize: 14,
        color: C.muted,
        textAlign: 'center',
        lineHeight: 22,
        letterSpacing: 0.2,
        marginBottom: 18,
    },

    // Trust badges
    badgeRow: {
        flexDirection: 'row',
        gap: 8,
        justifyContent: 'center',
        flexWrap: 'wrap',
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        backgroundColor: C.goldSoft,
        borderWidth: 1,
        borderColor: C.goldBorder,
        borderRadius: 20,
        paddingVertical: 5,
        paddingHorizontal: 11,
    },
    badgeLabel: {
        fontSize: 11,
        color: C.muted,
        fontWeight: '600' as const,
        letterSpacing: 0.2,
    },

    // ── Section headers ───────────────────────────
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingHorizontal: 16,
        marginBottom: 12,
    },
    sectionAccentLine: {
        width: 3,
        height: 18,
        borderRadius: 2,
        backgroundColor: C.gold,
    },
    sectionTitle: {
        fontSize: 15,
        color: C.ink,
        letterSpacing: 0.2,
    },

    // ── Accordion list ────────────────────────────
    accordionList: {
        paddingHorizontal: 16,
        gap: 10,
        marginBottom: 16,
    },
    accordionCard: {
        backgroundColor: C.surface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: C.border,
        overflow: 'hidden',
        ...Platform.select({
            ios: {
                shadowColor: '#8A7060',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.07,
                shadowRadius: 8,
            },
            android: { elevation: 2 },
        }),
    },
    accordionCardActive: {
        borderColor: C.goldBorder,
        ...Platform.select({
            ios: {
                shadowColor: C.gold,
                shadowOpacity: 0.12,
                shadowRadius: 10,
            },
        }),
    },
    accordionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 14,
        gap: 12,
    },
    accordionIconCircle: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: C.goldSoft,
        borderWidth: 1,
        borderColor: C.goldBorder,
        alignItems: 'center',
        justifyContent: 'center',
    },
    accordionIconCircleActive: {
        backgroundColor: C.gold,
        borderColor: C.gold,
    },
    accordionTitle: {
        flex: 1,
        fontSize: 14,
        color: C.ink,
        letterSpacing: 0.1,
    },
    accordionTitleActive: {
        color: C.gold,
    },
    accordionBody: {
        paddingHorizontal: 14,
        paddingBottom: 16,
    },
    chipsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        paddingTop: 4,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 30,
        backgroundColor: C.softBg,
        borderWidth: 1,
        borderColor: C.border,
    },
    chipActive: {
        backgroundColor: C.goldSoft,
        borderColor: C.goldBorder,
    },
    chipText: {
        fontSize: 13,
        color: C.muted,
    },
    chipTextActive: {
        color: C.gold,
        fontWeight: '600' as const,
    },

    // ── Selected summary card ─────────────────────
    selectedCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginHorizontal: 16,
        marginBottom: 20,
        backgroundColor: C.goldSoft,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: C.goldBorder,
        borderLeftWidth: 4,
        borderLeftColor: C.gold,
        padding: 14,
    },
    selectedIconCircle: {
        width: 36,
        height: 36,
        borderRadius: 11,
        backgroundColor: C.surface,
        borderWidth: 1,
        borderColor: C.goldBorder,
        alignItems: 'center',
        justifyContent: 'center',
    },
    selectedInfo: {
        flex: 1,
        gap: 2,
    },
    selectedLabel: {
        fontSize: 11,
        color: C.muted,
        letterSpacing: 0.5,
        textTransform: 'uppercase' as const,
    },
    selectedValue: {
        fontSize: 14,
        color: C.ink,
        letterSpacing: 0.1,
    },

    // ── Input ─────────────────────────────────────
    inputWrapper: {
        paddingHorizontal: 16,
        marginBottom: 20,
    },
    inputCard: {
        backgroundColor: C.surface,
        borderRadius: 16,
        borderWidth: 1.5,
        borderColor: C.border,
        overflow: 'hidden',
        marginBottom: 6,
    },
    inputCardFocused: {
        borderColor: C.goldBorder,
        ...Platform.select({
            ios: {
                shadowColor: C.gold,
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.20,
                shadowRadius: 8,
            },
        }),
    },
    textInput: {
        paddingHorizontal: 14,
        paddingTop: 14,
        paddingBottom: 14,
        fontSize: 14,
        color: C.ink,
        minHeight: 130,
        lineHeight: 22,
    },
    charCount: {
        fontSize: 11,
        color: C.muted,
        textAlign: 'right' as const,
        marginBottom: 12,
        letterSpacing: 0.2,
    },

    // Attach button
    attachBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: C.surface,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: C.border,
        borderStyle: 'dashed' as const,
        paddingVertical: 14,
        paddingHorizontal: 14,
    },
    attachIconCircle: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: C.goldSoft,
        borderWidth: 1,
        borderColor: C.goldBorder,
        alignItems: 'center',
        justifyContent: 'center',
    },
    attachTitle: {
        fontSize: 13,
        color: C.ink,
        letterSpacing: 0.1,
    },
    attachHint: {
        fontSize: 11,
        color: C.muted,
        marginTop: 2,
    },

    // ── Emergency card ────────────────────────────
    emergencyCard: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        marginHorizontal: 16,
        marginBottom: 24,
        backgroundColor: '#FFF1F0',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#FFCDD2',
        padding: 14,
    },
    emergencyIconCircle: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: '#FFE8E8',
        borderWidth: 1,
        borderColor: '#FFCDD2',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 1,
    },
    emergencyInfo: {
        flex: 1,
        gap: 4,
    },
    emergencyTitle: {
        fontSize: 13,
        color: C.error,
        letterSpacing: 0.2,
    },
    emergencyText: {
        fontSize: 12,
        color: '#7A4040',
        lineHeight: 18,
        letterSpacing: 0.1,
    },

    // ── Submit button ─────────────────────────────
    submitBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        backgroundColor: C.gold,
        marginHorizontal: 16,
        marginBottom: 16,
        paddingVertical: 16,
        borderRadius: 16,
        ...Platform.select({
            ios: {
                shadowColor: C.gold,
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.38,
                shadowRadius: 12,
            },
            android: { elevation: 8 },
        }),
    },
    submitText: {
        fontSize: 14,
        color: '#FFFFFF',
        letterSpacing: 2,
    },

    // ── Footer ────────────────────────────────────
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 4,
    },
    footerText: {
        fontSize: 11,
        color: '#C8C0B0',
        letterSpacing: 0.3,
        textAlign: 'center' as const,
    },
})