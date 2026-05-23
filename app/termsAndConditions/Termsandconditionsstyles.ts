import { C } from '@/constants/Colors'
import { StyleSheet, Platform } from 'react-native'


export const styles = StyleSheet.create({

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
        paddingTop: 32,
        paddingBottom: 26,
        paddingHorizontal: 24,
        borderBottomWidth: 1,
        borderBottomColor: C.faint,
        marginBottom: 16,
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
        fontSize: 24,
        color: C.ink,
        textAlign: 'center',
        lineHeight: 32,
        letterSpacing: 0.3,
        marginBottom: 10,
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
        marginBottom: 16,
    },
    updatedPill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: C.goldSoft,
        borderWidth: 1,
        borderColor: C.goldBorder,
        borderRadius: 20,
        paddingVertical: 5,
        paddingHorizontal: 14,
    },
    updatedText: {
        fontSize: 12,
        color: C.muted,
        letterSpacing: 0.2,
    },

    // ── Quick badges ──────────────────────────────
    badgeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        marginBottom: 16,
        gap: 10,
    },
    badge: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        backgroundColor: C.surface,
        borderRadius: 12,
        paddingVertical: 11,
        borderWidth: 1,
        borderColor: C.border,
        ...Platform.select({
            ios: {
                shadowColor: '#8A7060',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.06,
                shadowRadius: 4,
            },
            android: { elevation: 1 },
        }),
    },
    badgeLabel: {
        fontSize: 12,
        color: C.muted,
        fontWeight: '600' as const,
        letterSpacing: 0.2,
    },

    // ── Accordion card ────────────────────────────
    accordionCard: {
        backgroundColor: C.surface,
        marginHorizontal: 16,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: C.border,
        overflow: 'hidden',
        marginBottom: 16,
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
    accordionItem: {
        overflow: 'hidden',
    },
    accordionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 16,
        gap: 12,
    },
    accordionIconCircle: {
        width: 36,
        height: 36,
        borderRadius: 11,
        backgroundColor: C.goldSoft,
        borderWidth: 1,
        borderColor: C.goldBorder,
        alignItems: 'center',
        justifyContent: 'center',
    },
    accordionTitle: {
        flex: 1,
        fontSize: 14,
        color: C.ink,
        letterSpacing: 0.1,
    },
    accordionBody: {
        paddingHorizontal: 16,
        paddingBottom: 16,
    },
    accordionBodyInner: {
        backgroundColor: C.bg,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: C.faint,
        borderLeftWidth: 3,
        borderLeftColor: C.goldBorder,
        padding: 14,
    },
    accordionContent: {
        fontSize: 13,
        color: C.muted,
        lineHeight: 21,
        letterSpacing: 0.2,
    },
    sectionDivider: {
        height: 1,
        backgroundColor: C.faint,
        marginHorizontal: 16,
    },

    // ── Agreement note ────────────────────────────
    agreementNote: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 10,
        marginHorizontal: 16,
        marginBottom: 14,
        backgroundColor: C.goldSoft,
        borderWidth: 1,
        borderColor: C.goldBorder,
        borderRadius: 14,
        padding: 14,
    },
    agreementText: {
        flex: 1,
        fontSize: 13,
        color: C.muted,
        lineHeight: 20,
        letterSpacing: 0.2,
    },

    // ── Contact button ────────────────────────────
    contactBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginHorizontal: 16,
        marginBottom: 20,
        backgroundColor: C.surface,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: C.goldBorder,
        paddingVertical: 14,
        paddingHorizontal: 16,
    },
    contactBtnText: {
        flex: 1,
        fontSize: 14,
        color: C.gold,
        letterSpacing: 0.2,
    },

    // ── Footer ────────────────────────────────────
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 4,
    },
    footerText: {
        fontSize: 12,
        color: '#C8C0B0',
        letterSpacing: 0.3,
    },
})