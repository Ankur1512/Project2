import { C } from '@/constants/Colors'
import { StyleSheet, Platform } from 'react-native'

export const styles = StyleSheet.create({

    // ── Root ──────────────────────────────────────
    safe: {
        flex: 1,
        backgroundColor: C.bg,
    },
    scroll: {
        paddingBottom: 40,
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
        alignItems: 'center',
        paddingTop: 20,
        paddingBottom: 28,
        // backgroundColor: C.surface,
        borderBottomWidth: 1,
        borderBottomColor: C.faint,
        marginBottom: 20,
    },

    // App icon
    appIconWrapper: {
        position: 'relative',
        marginBottom: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },
    appIcon: {
        width: 88,
        height: 88,
        borderRadius: 28,
        backgroundColor: C.goldSoft,
        borderWidth: 2,
        borderColor: C.goldBorder,
        alignItems: 'center',
        justifyContent: 'center',
        ...Platform.select({
            ios: {
                shadowColor: C.gold,
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.22,
                shadowRadius: 14,
            },
            android: { elevation: 8 },
        }),
    },
    appIconText: {
        fontSize: 42,
    },
    ring1: {
        position: 'absolute',
        width: 108,
        height: 108,
        borderRadius: 34,
        borderWidth: 1,
        borderColor: C.goldBorder,
        opacity: 0.35,
    },
    ring2: {
        position: 'absolute',
        width: 130,
        height: 130,
        borderRadius: 42,
        borderWidth: 0.5,
        borderColor: C.goldBorder,
        opacity: 0.18,
    },

    // App name
    appName: {
        fontSize: 34,
        color: C.ink,
        letterSpacing: 9,
        marginBottom: 8,
    },

    // Shimmer gold bar
    goldBarOuter: {
        overflow: 'hidden',
        borderRadius: 2,
        marginBottom: 10,
    },
    goldBar: {
        width: 80,
        height: 3,
        backgroundColor: C.gold,
        borderRadius: 2,
        overflow: 'hidden',
    },
    shimmer: {
        position: 'absolute',
        top: 0,
        width: 40,
        height: '100%',
        backgroundColor: 'rgba(255,255,255,0.65)',
        opacity: 0.8,
    },

    appTagline: {
        fontSize: 12,
        color: C.muted,
        letterSpacing: 3,
        textTransform: 'uppercase',
        marginBottom: 16,
    },

    // Version pill
    versionPill: {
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
    versionText: {
        fontSize: 12,
        color: C.muted,
        letterSpacing: 0.3,
    },

    // ── Cards ─────────────────────────────────────
    card: {
        backgroundColor: C.surface,
        marginHorizontal: 16,
        marginBottom: 14,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: C.border,
        padding: 18,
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
    cardTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 14,
    },
    cardAccentLine: {
        width: 3,
        height: 18,
        borderRadius: 2,
        backgroundColor: C.gold,
    },
    cardTitle: {
        fontSize: 15,
        color: C.ink,
        letterSpacing: 0.2,
    },

    // Body copy
    bodyText: {
        fontSize: 14,
        color: C.muted,
        lineHeight: 22,
        letterSpacing: 0.2,
    },

    // ── Features grid ─────────────────────────────
    featuresGrid: {
        gap: 10,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    featureIconCircle: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: C.goldSoft,
        borderWidth: 1,
        borderColor: C.goldBorder,
        alignItems: 'center',
        justifyContent: 'center',
    },
    featureLabel: {
        fontSize: 14,
        color: C.ink,
        fontWeight: '500' as const,
        letterSpacing: 0.1,
    },

    // ── Links ─────────────────────────────────────
    linkRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        gap: 12,
    },
    linkIconCircle: {
        width: 36,
        height: 36,
        borderRadius: 11,
        backgroundColor: C.goldSoft,
        borderWidth: 1,
        borderColor: C.goldBorder,
        alignItems: 'center',
        justifyContent: 'center',
    },
    linkLabel: {
        flex: 1,
        fontSize: 14,
        color: C.ink,
        letterSpacing: 0.1,
    },
    linkDivider: {
        height: 1,
        backgroundColor: C.faint,
        marginLeft: 48,
    },

    // ── Footer ────────────────────────────────────
    footerBlock: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginTop: 8,
        marginBottom: 6,
    },
    footerText: {
        fontSize: 13,
        color: C.muted,
        letterSpacing: 0.3,
    },
    copyright: {
        textAlign: 'center',
        fontSize: 11,
        color: '#C8C0B0',
        letterSpacing: 0.3,
        marginBottom: 8,
    },
})