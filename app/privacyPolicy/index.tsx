import React, { useState, useRef } from 'react'
import {
    View,
    ScrollView,
    TouchableOpacity,
    Animated,
    StatusBar,
    SafeAreaView,
    LayoutAnimation,
    Platform,
    UIManager,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import AppText from '@/components/common/AppText'
import { styles } from './PrivacyPolicyStyles'
import AppHeader from '@/components/common/AppHeader'

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true)
}

const GOLD = '#B8892A'
const INK = '#1A1612'

const LAST_UPDATED = 'January 1, 2025'

interface Section {
    id: string
    icon: keyof typeof Ionicons.glyphMap
    title: string
    content: string
}

const SECTIONS: Section[] = [
    {
        id: '1',
        icon: 'information-circle-outline',
        title: 'Information We Collect',
        content:
            'We collect information you provide directly to us, such as your name, phone number, email address, and location when you register or use our services.\n\nWe also automatically collect certain information when you use Trimly, including device information, IP address, app usage data, and booking history to improve your experience.',
    },
    {
        id: '2',
        icon: 'sync-outline',
        title: 'How We Use Your Information',
        content:
            'Your information is used to:\n\n• Process and manage your bookings\n• Send appointment confirmations and reminders\n• Connect you with barbers and salons near you\n• Personalise your in-app recommendations\n• Improve our platform, features, and services\n• Respond to your support requests\n• Comply with legal obligations',
    },
    {
        id: '3',
        icon: 'share-social-outline',
        title: 'Sharing Your Information',
        content:
            'We do not sell your personal data. We may share your information with:\n\n• Barbers and salons to fulfil your bookings\n• Payment processors to handle transactions securely\n• Analytics providers to help us understand app usage\n• Legal authorities when required by law\n\nAll third-party partners are bound by confidentiality agreements.',
    },
    {
        id: '4',
        icon: 'location-outline',
        title: 'Location Data',
        content:
            'Trimly requests access to your device location to show nearby barbers and salons. Location data is only collected while the app is in use and is never shared with third parties for advertising purposes.\n\nYou can revoke location permission at any time from your device settings.',
    },
    {
        id: '5',
        icon: 'shield-checkmark-outline',
        title: 'Data Security',
        content:
            'We implement industry-standard security measures including data encryption in transit and at rest, secure servers, and regular security audits.\n\nWhile we strive to protect your data, no method of transmission over the internet is 100% secure. We encourage you to use a strong password and keep your account credentials confidential.',
    },
    {
        id: '6',
        icon: 'time-outline',
        title: 'Data Retention',
        content:
            'We retain your personal data for as long as your account is active or as needed to provide our services. If you delete your account, we will remove your personal data within 30 days, except where retention is required for legal or dispute-resolution purposes.',
    },
    {
        id: '7',
        icon: 'person-outline',
        title: 'Your Rights',
        content:
            'You have the right to:\n\n• Access the personal data we hold about you\n• Request correction of inaccurate information\n• Request deletion of your account and data\n• Opt out of marketing communications\n• Lodge a complaint with a data protection authority\n\nTo exercise these rights, contact us at privacy@trimly.app.',
    },
    {
        id: '8',
        icon: 'refresh-outline',
        title: 'Policy Updates',
        content:
            'We may update this Privacy Policy from time to time. We will notify you of significant changes via the app or by email. Continued use of Trimly after any update constitutes your acceptance of the revised policy.\n\nThe date at the top of this page indicates when the policy was last updated.',
    },
    {
        id: '9',
        icon: 'mail-outline',
        title: 'Contact Us',
        content:
            'If you have any questions or concerns about this Privacy Policy or how we handle your data, please reach out to us:\n\n📧  privacy@trimly.app\n📍  Trimly Technologies Pvt. Ltd.\n      Bengaluru, Karnataka, India\n\nWe aim to respond to all enquiries within 48 hours.',
    },
]

// ── Accordion item ─────────────────────────────────────
const AccordionItem = ({ section }: { section: Section }) => {
    const [open, setOpen] = useState(false)
    const rotateAnim = useRef(new Animated.Value(0)).current

    const toggle = () => {
        LayoutAnimation.configureNext({
            duration: 260,
            create: { type: 'easeInEaseOut', property: 'opacity' },
            update: { type: 'spring', springDamping: 0.8 },
        })
        Animated.timing(rotateAnim, {
            toValue: open ? 0 : 1,
            duration: 260,
            useNativeDriver: true,
        }).start()
        setOpen(prev => !prev)
    }

    const chevronRotate = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '180deg'],
    })

    return (
        <View style={styles.accordionItem}>
            <TouchableOpacity
                style={styles.accordionHeader}
                onPress={toggle}
                activeOpacity={0.75}
            >
                <View style={styles.accordionIconCircle}>
                    <Ionicons name={section.icon} size={17} color={GOLD} />
                </View>
                <AppText variant="medium" style={styles.accordionTitle}>
                    {section.title}
                </AppText>
                <Animated.View style={{ transform: [{ rotate: chevronRotate }] }}>
                    <Ionicons name="chevron-down" size={16} color="#C8C0B0" />
                </Animated.View>
            </TouchableOpacity>

            {open && (
                <View style={styles.accordionBody}>
                    <View style={styles.accordionBodyInner}>
                        <AppText variant="body" style={styles.accordionContent}>
                            {section.content}
                        </AppText>
                    </View>
                </View>
            )}
        </View>
    )
}

// ── Main screen ────────────────────────────────────────
export default function PrivacyPolicy() {
    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" backgroundColor="#FAFAF8" />

            <AppHeader title={'Privacy Policy'} />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

                {/* ── HERO BANNER ── */}
                <View style={styles.heroBanner}>
                    <View style={styles.heroIconWrapper}>
                        <Ionicons name="shield-checkmark" size={36} color={GOLD} />
                        <View style={styles.heroRing1} />
                        <View style={styles.heroRing2} />
                    </View>
                    <AppText variant="heading" style={styles.heroTitle}>
                        Your Privacy Matters
                    </AppText>
                    <View style={styles.goldBar} />
                    <AppText variant="body" style={styles.heroSub}>
                        We are committed to protecting your personal data and being
                        transparent about how we use it.
                    </AppText>
                    <View style={styles.updatedPill}>
                        <Ionicons name="time-outline" size={12} color={GOLD} />
                        <AppText variant="body" style={styles.updatedText}>
                            Last updated: {LAST_UPDATED}
                        </AppText>
                    </View>
                </View>

                {/* ── QUICK BADGES ── */}
                <View style={styles.badgeRow}>
                    {[
                        { icon: 'lock-closed-outline', label: 'Encrypted' },
                        { icon: 'eye-off-outline', label: 'Not Sold' },
                        { icon: 'server-outline', label: 'Secure' },
                    ].map((b) => (
                        <View key={b.label} style={styles.badge}>
                            <Ionicons name={b.icon as any} size={16} color={GOLD} />
                            <AppText variant="body" style={styles.badgeLabel}>{b.label}</AppText>
                        </View>
                    ))}
                </View>

                {/* ── ACCORDION SECTIONS ── */}
                <View style={styles.accordionCard}>
                    {SECTIONS.map((section, index) => (
                        <React.Fragment key={section.id}>
                            <AccordionItem section={section} />
                            {index < SECTIONS.length - 1 && (
                                <View style={styles.sectionDivider} />
                            )}
                        </React.Fragment>
                    ))}
                </View>

                {/* ── FOOTER ── */}
                <View style={styles.footer}>
                    <Ionicons name="heart" size={13} color={GOLD} />
                    <AppText variant="body" style={styles.footerText}>
                        Trimly Technologies Pvt. Ltd. · India
                    </AppText>
                    <Ionicons name="heart" size={13} color={GOLD} />
                </View>

                <View style={{ height: 32 }} />
            </ScrollView>
        </SafeAreaView>
    )
}