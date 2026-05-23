import { C } from '@/constants/Colors'
import { StyleSheet, Platform } from 'react-native'

export const styles = StyleSheet.create({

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
        width: 76,
        height: 76,
        borderRadius: 24,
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
        width: 92,
        height: 92,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: C.goldBorder,
        opacity: 0.35,
    },
    heroRing2: {
        position: 'absolute',
        width: 110,
        height: 110,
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
        marginBottom: 10,
        letterSpacing: 0.3,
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
        lineHeight: 21,
        letterSpacing: 0.2,
        marginBottom: 20,
    },

    // Perks strip
    perksRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 10,
    },
    perkItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: C.goldSoft,
        borderWidth: 1,
        borderColor: C.goldBorder,
        borderRadius: 20,
        paddingVertical: 6,
        paddingHorizontal: 12,
    },
    perkIconCircle: {
        // inline icon, no extra circle needed
    },
    perkLabel: {
        fontSize: 12,
        color: C.gold,
        fontWeight: '600' as const,
        letterSpacing: 0.2,
    },

    // ── Billing toggle ────────────────────────────
    toggleWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        marginBottom: 20,
        paddingHorizontal: 16,
    },
    toggleLabel: {
        fontSize: 14,
        color: C.muted,
        fontWeight: '600' as const,
    },
    toggleLabelActive: {
        color: C.ink,
        fontWeight: '800' as const,
    },
    toggleTrack: {
        width: 80,
        height: 32,
        borderRadius: 16,
        backgroundColor: C.gold,
        justifyContent: 'center',
        paddingHorizontal: 2,
        ...Platform.select({
            ios: {
                shadowColor: C.gold,
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.30,
                shadowRadius: 6,
            },
            android: { elevation: 4 },
        }),
    },
    toggleThumb: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#FFFFFF',
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.15,
                shadowRadius: 3,
            },
            android: { elevation: 2 },
        }),
    },
    toggleYearlyRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    saveBadge: {
        backgroundColor: '#E8F7F0',
        borderWidth: 1,
        borderColor: '#7ED4BE',
        borderRadius: 6,
        paddingHorizontal: 7,
        paddingVertical: 3,
    },
    saveBadgeText: {
        fontSize: 9,
        fontWeight: '800' as const,
        color: '#1A7A5E',
        letterSpacing: 0.8,
    },

    // ── Plan card ─────────────────────────────────
    planCard: {
        backgroundColor: C.surface,
        marginHorizontal: 16,
        marginBottom: 14,
        borderRadius: 20,
        borderWidth: 1.5,
        borderColor: C.border,
        overflow: 'hidden',
        ...Platform.select({
            ios: {
                shadowColor: '#8A7060',
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.08,
                shadowRadius: 10,
            },
            android: { elevation: 3 },
        }),
    },
    planTopStrip: {
        height: 4,
    },
    planHeader: {
        paddingHorizontal: 18,
        paddingTop: 16,
        paddingBottom: 10,
    },
    planNameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 4,
    },
    planName: {
        fontSize: 20,
        letterSpacing: 0.5,
    },
    planBadge: {
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    planBadgeText: {
        fontSize: 9,
        color: '#FFFFFF',
        fontWeight: '900' as const,
        letterSpacing: 1.2,
    },
    currentBadge: {
        backgroundColor: '#E8F7F0',
        borderWidth: 1,
        borderColor: '#7ED4BE',
        borderRadius: 6,
        paddingHorizontal: 7,
        paddingVertical: 3,
    },
    currentBadgeText: {
        fontSize: 9,
        fontWeight: '800' as const,
        color: '#1A7A5E',
        letterSpacing: 0.8,
    },
    planDesc: {
        fontSize: 13,
        color: C.muted,
        letterSpacing: 0.2,
        lineHeight: 19,
    },

    // Price
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingHorizontal: 18,
        paddingBottom: 14,
    },
    priceFlex: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: 2,
    },
    priceCurrency: {
        fontSize: 18,
        color: C.muted,
        marginBottom: 4,
        fontWeight: '700' as const,
    },
    priceAmount: {
        fontSize: 36,
        color: C.ink,
        letterSpacing: -0.5,
        lineHeight: 42,
    },
    pricePer: {
        fontSize: 14,
        color: C.muted,
        marginBottom: 6,
    },
    savingPill: {
        borderRadius: 8,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderWidth: 1,
    },
    savingText: {
        fontSize: 11,
        fontWeight: '700' as const,
        letterSpacing: 0.3,
    },

    planDivider: {
        height: 1,
        backgroundColor: C.faint,
        marginHorizontal: 18,
        marginBottom: 14,
    },

    // Feature list
    featureList: {
        paddingHorizontal: 18,
        paddingBottom: 18,
        gap: 10,
    },
    featureRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    featureIconCircle: {
        width: 24,
        height: 24,
        borderRadius: 7,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    featureLabel: {
        fontSize: 13,
        color: C.ink,
        flex: 1,
        letterSpacing: 0.1,
    },
    featureLabelDim: {
        color: C.muted,
        opacity: 0.6,
    },

    // ── CTA ───────────────────────────────────────
    ctaWrapper: {
        paddingHorizontal: 16,
        marginTop: 4,
        alignItems: 'center',
        gap: 10,
    },
    ctaBtn: {
        width: '100%',
        backgroundColor: C.gold,
        borderRadius: 16,
        paddingVertical: 17,
        alignItems: 'center',
        ...Platform.select({
            ios: {
                shadowColor: C.gold,
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.40,
                shadowRadius: 14,
            },
            android: { elevation: 10 },
        }),
    },
    ctaBtnText: {
        fontSize: 16,
        color: '#FFFFFF',
        letterSpacing: 1.5,
    },
    ctaNote: {
        fontSize: 12,
        color: C.muted,
        letterSpacing: 0.3,
    },
})