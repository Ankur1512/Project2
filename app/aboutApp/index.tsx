import React, { useRef, useEffect } from 'react'
import {
    View,
    ScrollView,
    TouchableOpacity,
    Animated,
    StatusBar,
    SafeAreaView,
    Linking,
    Platform,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import AppText from '@/components/common/AppText'
import { styles } from './Aboutappstyles'
import AppHeader from '@/components/common/AppHeader'
const GOLD = '#B8892A'
const INK = '#1A1612'

const APP_VERSION = '1.0.0'
const BUILD = '2025'

// ── Content sections ──────────────────────────────────
const features = [
    { icon: 'cut-outline', label: 'Book Top-Rated Barbers' },
    { icon: 'home-outline', label: 'Home Service at Your Door' },
    { icon: 'calendar-outline', label: 'Easy Appointment Scheduling' },
    { icon: 'wallet-outline', label: 'Secure & Fast Payments' },
    { icon: 'star-outline', label: 'Ratings & Reviews' },
    { icon: 'notifications-outline', label: 'Real-Time Booking Updates' },
]

const links = [
    { icon: 'shield-checkmark-outline', label: 'Privacy Policy', url: 'https://trimly.app/privacy' },
    { icon: 'document-text-outline', label: 'Terms & Conditions', url: 'https://trimly.app/terms' },
    { icon: 'help-circle-outline', label: 'Help & Support', url: 'https://trimly.app/support' },
    { icon: 'globe-outline', label: 'Visit Our Website', url: 'https://trimly.app' },
]

export default function AboutApp() {
    // Entrance animations
    const heroAnim = useRef(new Animated.Value(0)).current
    const contentAnim = useRef(new Animated.Value(0)).current
    const shimmer = useRef(new Animated.Value(-160)).current

    useEffect(() => {
        Animated.stagger(140, [
            Animated.spring(heroAnim, { toValue: 1, useNativeDriver: true, tension: 70, friction: 9 }),
            Animated.spring(contentAnim, { toValue: 1, useNativeDriver: true, tension: 60, friction: 10 }),
        ]).start()

        // Shimmer loop on gold bar
        const loop = Animated.loop(
            Animated.sequence([
                Animated.timing(shimmer, { toValue: 160, duration: 1800, useNativeDriver: true }),
                Animated.timing(shimmer, { toValue: -160, duration: 0, useNativeDriver: true }),
                Animated.delay(2200),
            ])
        )
        loop.start()
        return () => loop.stop()
    }, [])

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" backgroundColor="#FAFAF8" />

            <AppHeader title={'About'} />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

                {/* ── HERO BLOCK ── */}
                <Animated.View
                    style={[
                        styles.hero,
                        {
                            opacity: heroAnim,
                            transform: [{
                                translateY: heroAnim.interpolate({
                                    inputRange: [0, 1], outputRange: [-20, 0],
                                }),
                            }],
                        },
                    ]}
                >
                    {/* App icon */}
                    <View style={styles.appIconWrapper}>
                        <View style={styles.appIcon}>
                            <AppText style={styles.appIconText}>✂</AppText>
                        </View>
                        {/* Concentric rings */}
                        <View style={styles.ring1} />
                        <View style={styles.ring2} />
                    </View>

                    {/* App name */}
                    <AppText variant="heading" style={styles.appName}>TRIMLY</AppText>

                    {/* Animated shimmer gold bar */}
                    <View style={styles.goldBarOuter}>
                        <View style={styles.goldBar}>
                            <Animated.View style={[styles.shimmer, { transform: [{ translateX: shimmer }] }]} />
                        </View>
                    </View>

                    <AppText variant="subHeading" style={styles.appTagline}>
                        Premium Barber Booking
                    </AppText>

                    {/* Version pill */}
                    <View style={styles.versionPill}>
                        <Ionicons name="code-slash-outline" size={12} color={GOLD} />
                        <AppText variant="body" style={styles.versionText}>
                            Version {APP_VERSION}  ·  Build {BUILD}
                        </AppText>
                    </View>
                </Animated.View>

                {/* ── CONTENT ── */}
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
                    {/* ── ABOUT COPY ── */}
                    <View style={styles.card}>
                        <View style={styles.cardTitleRow}>
                            <View style={styles.cardAccentLine} />
                            <AppText variant="subHeading" style={styles.cardTitle}>What is Trimly?</AppText>
                        </View>
                        <AppText variant="body" style={styles.bodyText}>
                            Trimly is India's #1 barber booking app — connecting customers with
                            top-rated, verified barbers for in-salon appointments and doorstep
                            grooming services.
                        </AppText>
                        <AppText variant="body" style={[styles.bodyText, { marginTop: 10 }]}>
                            Whether you prefer a classic cut at your favourite salon or a
                            premium home service, Trimly makes every booking effortless,
                            fast, and reliable.
                        </AppText>
                    </View>

                    {/* ── FEATURES ── */}
                    <View style={styles.card}>
                        <View style={styles.cardTitleRow}>
                            <View style={styles.cardAccentLine} />
                            <AppText variant="subHeading" style={styles.cardTitle}>Key Features</AppText>
                        </View>
                        <View style={styles.featuresGrid}>
                            {features.map((f, i) => (
                                <View key={i} style={styles.featureItem}>
                                    <View style={styles.featureIconCircle}>
                                        <Ionicons name={f.icon as any} size={18} color={GOLD} />
                                    </View>
                                    <AppText variant="body" style={styles.featureLabel}>{f.label}</AppText>
                                </View>
                            ))}
                        </View>
                    </View>

                    {/* ── LINKS ── */}
                    <View style={styles.card}>
                        <View style={styles.cardTitleRow}>
                            <View style={styles.cardAccentLine} />
                            <AppText variant="subHeading" style={styles.cardTitle}>Legal & Support</AppText>
                        </View>
                        {links.map((link, index) => (
                            <React.Fragment key={link.label}>
                                <TouchableOpacity
                                    style={styles.linkRow}
                                    onPress={() => Linking.openURL(link.url)}
                                    activeOpacity={0.7}
                                >
                                    <View style={styles.linkIconCircle}>
                                        <Ionicons name={link.icon as any} size={17} color={GOLD} />
                                    </View>
                                    <AppText variant="medium" style={styles.linkLabel}>{link.label}</AppText>
                                    <Ionicons name="chevron-forward" size={15} color="#C8C0B0" />
                                </TouchableOpacity>
                                {index < links.length - 1 && <View style={styles.linkDivider} />}
                            </React.Fragment>
                        ))}
                    </View>

                    {/* ── MADE WITH LOVE ── */}
                    <View style={styles.footerBlock}>
                        <Ionicons name="heart" size={14} color={GOLD} />
                        <AppText variant="body" style={styles.footerText}>
                            Made with love in India
                        </AppText>
                        <Ionicons name="heart" size={14} color={GOLD} />
                    </View>

                    <AppText variant="body" style={styles.copyright}>
                        © {BUILD} Trimly. All rights reserved.
                    </AppText>

                </Animated.View>

            </ScrollView>
        </SafeAreaView>
    )
}