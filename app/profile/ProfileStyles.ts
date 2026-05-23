import { StyleSheet, Platform } from 'react-native';

const C = {
    bg: '#FAFAF8',
    surface: '#FFFFFF',
    surfaceHigh: '#F5F0E6',
    gold: '#B8892A',
    goldSoft: '#FFF4DC',
    goldBorder: '#E8C97A',
    ink: '#1A1612',
    muted: '#7A746A',
    faint: '#F0EAE0',
    border: '#E8E2D8',
};

export default StyleSheet.create({

    // ── Root ──────────────────────────────────────
    container: {
        flex: 1,
        // backgroundColor: C.bg,
    },
    scrollContent: {
        paddingBottom: 24,
    },

    // ── Header ────────────────────────────────────
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        // paddingTop: Platform.OS === 'ios' ? 8 : 14,
        // paddingBottom: 14,
        backgroundColor: C.surface,
        // borderBottomWidth: 1,
        // borderBottomColor: C.faint,
        // marginTop: 10
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: C.ink,
        letterSpacing: 0.4,
        fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    },
    headerIcons: {
        flexDirection: 'row',
        gap: -10,
        marginTop: 12
    },
    iconButton: {
        width: 38,
        height: 38,
        borderRadius: 12,
        // backgroundColor: C.surfaceHigh,
        // borderWidth: 1,
        borderColor: C.border,
        alignItems: 'center',
        justifyContent: 'center',
    },

    // ── Profile Card ──────────────────────────────
    profileCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: C.surface,
        paddingHorizontal: 20,
        paddingVertical: 10,
        gap: 18,
    },
    avatarWrapper: {
        position: 'relative',
    },
    avatar: {
        width: 76,
        height: 76,
        borderRadius: 38,
        backgroundColor: C.gold,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: C.goldBorder,
        ...Platform.select({
            ios: {
                shadowColor: C.gold,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.28,
                shadowRadius: 10,
            },
            android: { elevation: 6 },
        }),
    },
    avatarText: {
        fontSize: 26,
        fontWeight: '800',
        color: '#FFFFFF',
        letterSpacing: 1,
    },
    editBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: C.ink,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: C.surface,
    },
    userDetails: {
        flex: 1,
        gap: 5,
    },
    userName: {
        fontSize: 20,
        fontWeight: '800',
        color: C.ink,
        marginBottom: 4,
        fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    detailText: {
        fontSize: 13,
        color: C.muted,
        fontWeight: '500',
    },

    // Gold accent rule
    accentLine: {
        height: 3,
        backgroundColor: C.gold,
        marginHorizontal: 20,
        borderRadius: 2,
        marginTop: -1,
        marginBottom: 16,
        width: 40,
    },

    // ── Stats Card ────────────────────────────────
    statsCard: {
        flexDirection: 'row',
        backgroundColor: C.surface,
        marginHorizontal: 16,
        marginBottom: 16,
        borderRadius: 18,
        paddingVertical: 18,
        borderWidth: 1,
        borderColor: C.border,
        ...Platform.select({
            ios: {
                shadowColor: '#8A7060',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.07,
                shadowRadius: 8,
            },
            android: { elevation: 3 },
        }),
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
        gap: 4,
    },
    statNumber: {
        fontSize: 19,
        fontWeight: '800',
        color: C.ink,
        letterSpacing: 0.3,
    },
    statLabel: {
        fontSize: 11,
        color: C.muted,
        fontWeight: '500',
        textTransform: 'uppercase',
        letterSpacing: 0.8,
    },
    statDivider: {
        width: 1,
        backgroundColor: C.faint,
        marginVertical: 4,
    },

    // ── Action Buttons ────────────────────────────
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        marginBottom: 16,
        gap: 10,
    },
    actionBtn: {
        flex: 1,
        backgroundColor: C.surface,
        borderRadius: 16,
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        borderWidth: 1,
        borderColor: C.border,
        ...Platform.select({
            ios: {
                shadowColor: '#8A7060',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.06,
                shadowRadius: 6,
            },
            android: { elevation: 2 },
        }),
    },
    actionIconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: C.goldSoft,
        borderWidth: 1,
        borderColor: C.goldBorder,
        alignItems: 'center',
        justifyContent: 'center',
    },
    actionLabel: {
        fontSize: 11,
        fontWeight: '700',
        color: C.muted,
        textAlign: 'center',
        letterSpacing: 0.2,
    },

    // ── Menu Card ─────────────────────────────────
    menuCard: {
        backgroundColor: C.surface,
        marginHorizontal: 16,
        marginBottom: 16,
        borderRadius: 18,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: C.border,
        ...Platform.select({
            ios: {
                shadowColor: '#8A7060',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.06,
                shadowRadius: 8,
            },
            android: { elevation: 2 },
        }),
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: C.faint,
        gap: 14,
    },
    menuItemLast: {
        borderBottomWidth: 0,
    },
    menuIconCircle: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: C.goldSoft,
        borderWidth: 1,
        borderColor: C.goldBorder,
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuIconCircleDanger: {
        backgroundColor: '#FFF0F0',
        borderColor: '#F5C0C0',
    },
    menuLabel: {
        flex: 1,
        fontSize: 14,
        fontWeight: '600',
        color: C.ink,
        letterSpacing: 0.1,
    },
    menuLabelDanger: {
        color: '#C0392B',
    },

    // ── Log Out ───────────────────────────────────
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginHorizontal: 16,
        paddingVertical: 15,
        borderRadius: 14,
        backgroundColor: '#FFF0F0',
        borderWidth: 1,
        borderColor: '#F5C0C0',
    },
    logoutText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#C0392B',
        letterSpacing: 0.5,
    },
});