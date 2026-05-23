import React, { useState, useRef, useEffect } from 'react'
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
    Linking,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import AppText from '@/components/common/AppText'
import { styles } from './Termsandconditionsstyles'
import AppHeader from '@/components/common/AppHeader'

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
        icon: 'document-text-outline',
        title: 'Acceptance of Terms',
        content:
            'By downloading, installing, or using the Trimly application ("App"), you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our App.\n\nThese terms apply to all users of Trimly, including customers, barbers, and salon owners.',
    },
    {
        id: '2',
        icon: 'person-add-outline',
        title: 'User Accounts',
        content:
            'To use Trimly, you must:\n\n• Be at least 18 years of age\n• Provide accurate and complete registration information\n• Keep your account credentials secure and confidential\n• Notify us immediately of any unauthorised account access\n\nYou are solely responsible for all activity that occurs under your account. Trimly reserves the right to suspend or terminate accounts that violate these terms.',
    },
    {
        id: '3',
        icon: 'cut-outline',
        title: 'Booking & Services',
        content:
            'Trimly acts as a platform connecting customers with barbers and salons. We do not directly provide grooming services.\n\n• Bookings are confirmed only upon receiving a confirmation notification\n• Service quality is the responsibility of the individual barber or salon\n• Trimly is not liable for the quality of grooming services rendered\n• Prices displayed are set by service providers and may change without notice',
    },
    {
        id: '4',
        icon: 'card-outline',
        title: 'Payments & Refunds',
        content:
            'All payments processed through Trimly are handled by secure third-party payment gateways.\n\n• Prices include applicable taxes unless stated otherwise\n• Refunds are subject to individual barber/salon cancellation policies\n• In case of a technical payment error, contact support within 24 hours\n• Trimly may charge a nominal platform fee on transactions\n\nFor refund requests, email us at billing@trimly.app.',
    },
    {
        id: '5',
        icon: 'close-circle-outline',
        title: 'Cancellations',
        content:
            'Cancellation policies vary by service provider. Generally:\n\n• Free cancellation is available up to 2 hours before the appointment\n• Late cancellations (under 2 hours) may incur a cancellation fee\n• No-shows may be charged the full service amount\n• Repeated cancellations may result in account restrictions\n\nBarbers and salons may also cancel appointments. In such cases, you will receive a full refund and be notified promptly.',
    },
    {
        id: '6',
        icon: 'star-outline',
        title: 'Ratings & Reviews',
        content:
            'Trimly encourages honest and fair reviews of services.\n\n• Reviews must be based on genuine booking experiences\n• Defamatory, offensive, or false reviews are strictly prohibited\n• Trimly reserves the right to remove reviews that violate our guidelines\n• Attempting to manipulate ratings (fake reviews, review bombing) may result in account termination',
    },
    {
        id: '7',
        icon: 'ban-outline',
        title: 'Prohibited Conduct',
        content:
            'You agree not to:\n\n• Use the App for any unlawful purpose\n• Harass, abuse, or threaten barbers, salons, or other users\n• Attempt to reverse-engineer or exploit the App\n• Scrape, copy, or redistribute App content without permission\n• Create multiple accounts to abuse promotions or referral programmes\n• Impersonate another person or entity\n\nViolation of these rules may result in immediate account suspension.',
    },
    {
        id: '8',
        icon: 'shield-outline',
        title: 'Limitation of Liability',
        content:
            'To the fullest extent permitted by law, Trimly shall not be liable for:\n\n• Indirect, incidental, or consequential damages\n• Loss of data or business opportunities\n• Physical harm arising from grooming services\n• Service interruptions or technical failures\n\nOur total liability to you for any claim shall not exceed the amount you paid to Trimly in the preceding 3 months.',
    },
    {
        id: '9',
        icon: 'create-outline',
        title: 'Changes to Terms',
        content:
            'Trimly reserves the right to update these Terms and Conditions at any time. We will notify you of material changes via the App or by email.\n\nContinued use of the App after any update constitutes your acceptance of the revised terms. We recommend reviewing these terms periodically.',
    },
    {
        id: '10',
        icon: 'mail-outline',
        title: 'Contact & Disputes',
        content:
            'For questions, disputes, or legal notices, please contact us:\n\n📧  legal@trimly.app\n📍  Trimly Technologies Pvt. Ltd.\n      Bengaluru, Karnataka, India\n\nAll disputes shall be governed by the laws of India and subject to the exclusive jurisdiction of courts in Bengaluru.',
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
        setOpen(p => !p)
    }

    const chevronRotate = rotateAnim.interpolate({
        inputRange: [0, 1], outputRange: ['0deg', '180deg'],
    })

    return (
        <View style={styles.accordionItem}>
            <TouchableOpacity style={styles.accordionHeader} onPress={toggle} activeOpacity={0.75}>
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
export default function TermsAndConditions() {
    const headerAnim = useRef(new Animated.Value(0)).current
    const contentAnim = useRef(new Animated.Value(0)).current

    useEffect(() => {
        Animated.stagger(130, [
            Animated.spring(headerAnim, { toValue: 1, useNativeDriver: true, tension: 70, friction: 9 }),
            Animated.spring(contentAnim, { toValue: 1, useNativeDriver: true, tension: 60, friction: 10 }),
        ]).start()
    }, [])

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" backgroundColor="#FAFAF8" />

            {/* ── HEADER ── */}

            <AppHeader title={'Terms & Conditions'} />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

                {/* ── HERO ── */}
                <Animated.View
                    style={[
                        styles.hero,
                        {
                            opacity: headerAnim,
                            transform: [{
                                translateY: headerAnim.interpolate({
                                    inputRange: [0, 1], outputRange: [-18, 0],
                                }),
                            }],
                        },
                    ]}
                >
                    <View style={styles.heroIconWrapper}>
                        <Ionicons name="document-text" size={34} color={GOLD} />
                        <View style={styles.heroRing1} />
                        <View style={styles.heroRing2} />
                    </View>

                    <AppText variant="heading" style={styles.heroTitle}>
                        Our Terms of{'\n'}Service
                    </AppText>
                    <View style={styles.goldBar} />
                    <AppText variant="body" style={styles.heroSub}>
                        Please read these terms carefully before using Trimly.
                        By using our app, you agree to these conditions.
                    </AppText>

                    <View style={styles.updatedPill}>
                        <Ionicons name="time-outline" size={12} color={GOLD} />
                        <AppText variant="body" style={styles.updatedText}>
                            Last updated: {LAST_UPDATED}
                        </AppText>
                    </View>
                </Animated.View>

                {/* ── QUICK BADGES ── */}
                <Animated.View
                    style={[
                        styles.badgeRow,
                        {
                            opacity: contentAnim,
                            transform: [{
                                translateY: contentAnim.interpolate({
                                    inputRange: [0, 1], outputRange: [16, 0],
                                }),
                            }],
                        },
                    ]}
                >
                    {[
                        { icon: 'shield-checkmark-outline', label: 'Fair Use' },
                        { icon: 'people-outline', label: 'User Rights' },
                        { icon: 'lock-closed-outline', label: 'Secure' },
                    ].map(b => (
                        <View key={b.label} style={styles.badge}>
                            <Ionicons name={b.icon as any} size={16} color={GOLD} />
                            <AppText variant="body" style={styles.badgeLabel}>{b.label}</AppText>
                        </View>
                    ))}
                </Animated.View>

                {/* ── ACCORDION ── */}
                <Animated.View
                    style={{
                        opacity: contentAnim,
                        transform: [{
                            translateY: contentAnim.interpolate({
                                inputRange: [0, 1], outputRange: [24, 0],
                            }),
                        }],
                    }}
                >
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
                </Animated.View>

                {/* ── AGREEMENT NOTE ── */}
                <View style={styles.agreementNote}>
                    <Ionicons name="checkmark-circle" size={18} color={GOLD} />
                    <AppText variant="body" style={styles.agreementText}>
                        By using Trimly, you confirm that you have read and
                        agreed to these Terms & Conditions.
                    </AppText>
                </View>

                {/* ── CONTACT LINK ── */}
                <TouchableOpacity
                    style={styles.contactBtn}
                    onPress={() => Linking.openURL('mailto:legal@trimly.app')}
                    activeOpacity={0.8}
                >
                    <Ionicons name="mail-outline" size={16} color={GOLD} />
                    <AppText variant="medium" style={styles.contactBtnText}>
                        Questions? Email legal@trimly.app
                    </AppText>
                    <Ionicons name="arrow-forward" size={14} color={GOLD} />
                </TouchableOpacity>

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