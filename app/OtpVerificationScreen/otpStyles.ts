import { StyleSheet, Platform } from 'react-native'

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
    mutedBorder: '#D5CFC5',
}

export const styles = StyleSheet.create({

    // ── Root ──────────────────────────────────────
    safe: {
        flex: 1,
        backgroundColor: C.bg,
    },
    flex: {
        flex: 1,
    },

    // ── Header bar (matches every other screen) ───
    headerBar: {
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
        backgroundColor: C.surfaceHigh,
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

    // ── Scrollable content ────────────────────────
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 32,
        paddingBottom: 24,
    },

    // ── Hero section ──────────────────────────────
    heroSection: {
        alignItems: 'center',
        marginBottom: 32,
    },
    iconBadge: {
        width: 84,
        height: 84,
        borderRadius: 26,
        backgroundColor: C.goldSoft,
        borderWidth: 1.5,
        borderColor: C.goldBorder,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
        position: 'relative',
        ...Platform.select({
            ios: {
                shadowColor: C.gold,
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.18,
                shadowRadius: 14,
            },
            android: { elevation: 6 },
        }),
    },
    // Concentric rings — consistent with About, Privacy, etc.
    ring1: {
        position: 'absolute',
        width: 102,
        height: 102,
        borderRadius: 32,
        borderWidth: 1,
        borderColor: C.goldBorder,
        opacity: 0.35,
    },
    ring2: {
        position: 'absolute',
        width: 122,
        height: 122,
        borderRadius: 38,
        borderWidth: 0.5,
        borderColor: C.goldBorder,
        opacity: 0.18,
    },
    title: {
        fontSize: 28,
        color: C.ink,
        textAlign: 'center',
        letterSpacing: 0.3,
        marginBottom: 10,
        fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    },
    // Accent rule — identical to login, about, privacy screens
    accentLine: {
        width: 36,
        height: 3,
        borderRadius: 2,
        backgroundColor: C.gold,
        marginBottom: 14,
    },
    subtitle: {
        fontSize: 14,
        color: C.muted,
        textAlign: 'center',
        marginBottom: 10,
        letterSpacing: 0.3,
    },
    phoneRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    phoneNumber: {
        fontSize: 16,
        color: C.ink,
        letterSpacing: 0.5,
    },
    editPill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        paddingVertical: 5,
        paddingHorizontal: 12,
        borderRadius: 20,
        backgroundColor: C.goldSoft,
        borderWidth: 1,
        borderColor: C.goldBorder,
    },
    editText: {
        fontSize: 12,
        color: C.gold,
        fontWeight: '700' as const,
        letterSpacing: 0.3,
    },

    // ── Progress bar ──────────────────────────────
    progressTrack: {
        height: 3,
        backgroundColor: C.faint,
        borderRadius: 2,
        marginBottom: 20,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%' as any,
        backgroundColor: C.gold,
        borderRadius: 2,
    },

    // ── OTP Boxes ─────────────────────────────────
    boxRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    box: {
        width: 48,
        height: 58,
        borderRadius: 14,
        backgroundColor: C.surface,
        borderWidth: 1.5,
        borderColor: C.mutedBorder,
        textAlign: 'center',
        fontSize: 24,
        fontWeight: '700' as const,
        color: C.ink,
        ...Platform.select({
            ios: {
                shadowColor: '#8A7060',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.07,
                shadowRadius: 5,
            },
            android: { elevation: 2 },
        }),
    },
    boxFocused: {
        borderColor: C.gold,
        ...Platform.select({
            ios: {
                shadowColor: C.gold,
                shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 0.28,
                shadowRadius: 10,
            },
        }),
    },
    boxFilled: {
        borderColor: C.goldBorder,
        backgroundColor: C.goldSoft,
    },

    // ── Timer & Resend ────────────────────────────
    timerRow: {
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 22,
    },
    timerText: {
        fontSize: 14,
        color: C.muted,
        letterSpacing: 0.2,
    },
    timerCount: {
        color: C.gold,
        fontSize: 15,
    },
    resendBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 7,
        paddingVertical: 9,
        paddingHorizontal: 20,
        borderRadius: 20,
        backgroundColor: C.goldSoft,
        borderWidth: 1,
        borderColor: C.goldBorder,
    },
    resendText: {
        fontSize: 14,
        color: C.gold,
        letterSpacing: 0.3,
    },

    // CTA text override (AppButton handles the button itself)
    btnText: {
        fontSize: 13,
        fontWeight: '900' as const,
        letterSpacing: 2.5,
        color: '#FFFFFF',
    },

    // ── Scissors divider (Ionicons cut-outline) ───
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 22,
        gap: 10,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: C.faint,
    },

    // ── Help ──────────────────────────────────────
    helpRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        flexWrap: 'wrap' as const,
        marginBottom: 18,
    },
    helpText: {
        fontSize: 13,
        color: C.muted,
    },
    helpLink: {
        fontSize: 13,
        color: C.gold,
        textDecorationLine: 'underline' as const,
    },

    // ── Secure note ───────────────────────────────
    secureNote: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: C.goldSoft,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: C.faint,
        paddingVertical: 13,
        paddingHorizontal: 16,
    },
    secureText: {
        fontSize: 12,
        color: C.muted,
        letterSpacing: 0.2,
        lineHeight: 18,
    },
})