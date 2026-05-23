import { C } from '@/constants/Colors'
import { StyleSheet, Platform } from 'react-native'

export default StyleSheet.create({

    // ── Root ──────────────────────────────────────
    safe: {
        flex: 1,
        backgroundColor: C.bg,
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
        fontWeight: '800',
        color: C.ink,
        fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
        letterSpacing: 0.3,
    },

    // ── Search bar ────────────────────────────────
    searchWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: C.surface,
        marginHorizontal: 16,
        marginTop: 14,
        marginBottom: 6,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: C.border,
        paddingHorizontal: 14,
        height: 48,
        ...Platform.select({
            ios: {
                shadowColor: '#8A7060',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.07,
                shadowRadius: 6,
            },
            android: { elevation: 2 },
        }),
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        fontSize: 15,
        color: C.ink,
        fontWeight: '500',
    },

    scroll: {
        flex: 1,
    },

    // ── Quick actions block ───────────────────────
    // Mirrors the blue card in the reference screenshot
    quickBlock: {
        backgroundColor: C.goldSoft,
        marginHorizontal: 16,
        marginTop: 14,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: C.goldBorder,
        overflow: 'hidden',
        ...Platform.select({
            ios: {
                shadowColor: C.gold,
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.10,
                shadowRadius: 8,
            },
            android: { elevation: 3 },
        }),
    },
    quickRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
        gap: 12,
    },
    quickIconCircle: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: C.surface,
        borderWidth: 1,
        borderColor: C.goldBorder,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quickIconCircleAdd: {
        backgroundColor: C.surface,
    },
    quickInfo: {
        flex: 1,
    },
    quickTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: C.gold,
        marginBottom: 2,
    },
    quickSub: {
        fontSize: 12,
        color: C.muted,
        lineHeight: 16,
    },
    addAddressLabel: {
        flex: 1,
        fontSize: 14,
        fontWeight: '700',
        color: C.gold,
    },

    rowDivider: {
        height: 1,
        backgroundColor: C.goldBorder,
        marginHorizontal: 16,
        opacity: 0.4,
    },

    // ── Saved addresses section ───────────────────
    sectionBlock: {
        backgroundColor: C.surface,
        marginHorizontal: 16,
        marginTop: 20,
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
    sectionTitle: {
        fontSize: 10,
        fontWeight: '800',
        color: C.muted,
        letterSpacing: 2,
        paddingHorizontal: 16,
        paddingTop: 14,
        paddingBottom: 10,
        textTransform: 'uppercase',
    },

    // Address row (compact — not a big card)
    addressRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 12,
    },
    addrIconCircle: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: C.goldSoft,
        borderWidth: 1,
        borderColor: C.goldBorder,
        alignItems: 'center',
        justifyContent: 'center',
    },
    addrInfo: {
        flex: 1,
        gap: 2,
    },
    addrTopRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 2,
    },
    addrType: {
        fontSize: 14,
        fontWeight: '700',
        color: C.ink,
    },
    defaultBadge: {
        backgroundColor: '#E8F7F0',
        borderWidth: 1,
        borderColor: '#7ED4BE',
        borderRadius: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    defaultBadgeText: {
        fontSize: 9,
        fontWeight: '800',
        color: '#1A7A5E',
        letterSpacing: 0.8,
    },
    addrStreet: {
        fontSize: 13,
        color: C.muted,
        fontWeight: '500',
    },
    addrCity: {
        fontSize: 12,
        color: '#A09880',
    },

    // Edit / delete icons
    addrActions: {
        flexDirection: 'row',
        gap: 6,
    },
    actionIcon: {
        width: 32,
        height: 32,
        borderRadius: 10,
        backgroundColor: C.softBg,
        borderWidth: 1,
        borderColor: C.border,
        alignItems: 'center',
        justifyContent: 'center',
    },

    // Set as default
    setDefaultBtn: {
        alignSelf: 'flex-start',
        marginLeft: 66,   // aligns under the address text (icon width + gap)
        marginBottom: 10,
        marginTop: -2,
    },
    setDefaultText: {
        fontSize: 12,
        color: C.gold,
        fontWeight: '700',
        textDecorationLine: 'underline',
    },

    // ── Empty state ───────────────────────────────
    emptyState: {
        alignItems: 'center',
        paddingVertical: 48,
        gap: 10,
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: C.ink,
    },
    emptySub: {
        fontSize: 13,
        color: C.muted,
    },

    // ── Modal bottom sheet ────────────────────────
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.38)',
        justifyContent: 'flex-end',
    },
    modalSheet: {
        backgroundColor: C.surface,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        paddingHorizontal: 20,
        maxHeight: '92%',
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: -6 },
                shadowOpacity: 0.12,
                shadowRadius: 16,
            },
            android: { elevation: 20 },
        }),
    },
    sheetHandle: {
        width: 36,
        height: 4,
        borderRadius: 2,
        backgroundColor: C.border,
        alignSelf: 'center',
        marginTop: 10,
        marginBottom: 4,
    },
    modalHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
    },
    modalTitle: {
        fontSize: 17,
        fontWeight: '800',
        color: C.ink,
        fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    },
    modalCloseBtn: {
        width: 34,
        height: 34,
        borderRadius: 10,
        backgroundColor: C.softBg,
        borderWidth: 1,
        borderColor: C.border,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalAccentLine: {
        height: 3,
        width: 36,
        backgroundColor: C.gold,
        borderRadius: 2,
        marginBottom: 18,
    },
    modalScroll: {
        paddingBottom: 36,
    },

    // ── Form inputs ───────────────────────────────
    inputLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: C.muted,
        letterSpacing: 0.8,
        textTransform: 'uppercase',
        marginBottom: 7,
        marginTop: 14,
    },
    input: {
        backgroundColor: C.bg,
        borderWidth: 1.5,
        borderColor: C.border,
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 14,
        color: C.ink,
        fontWeight: '500',
    },
    inputRow: {
        flexDirection: 'row',
        gap: 10,
    },
    inputHalf: {
        flex: 1,
    },

    // Type selector
    typeRow: {
        flexDirection: 'row',
        gap: 10,
    },
    typeBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 11,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: C.goldBorder,
        backgroundColor: C.goldSoft,
    },
    typeBtnActive: {
        backgroundColor: C.gold,
        borderColor: C.gold,
        ...Platform.select({
            ios: {
                shadowColor: C.gold,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.30,
                shadowRadius: 8,
            },
            android: { elevation: 5 },
        }),
    },
    typeBtnText: {
        fontSize: 13,
        fontWeight: '700',
        color: C.gold,
    },
    typeBtnTextActive: {
        color: '#FFFFFF',
    },

    // Save button
    saveBtn: {
        backgroundColor: C.gold,
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: 24,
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
    saveBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 2.5,
    },
})