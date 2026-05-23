import React, { useState, useRef, useEffect } from 'react'
import {
    View,
    ScrollView,
    TouchableOpacity,
    Animated,
    StatusBar,
    SafeAreaView,
    Alert,
    Platform,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import AppText from '@/components/common/AppText'
import { styles } from './Membershipplanstyles'
import AppHeader from '@/components/common/AppHeader'

const GOLD = '#B8892A'
const INK = '#1A1612'

// ── Plan data ──────────────────────────────────────────
interface Plan {
    id: string
    name: string
    badge?: string
    priceMonthly: number
    priceYearly: number
    color: string
    colorSoft: string
    colorBorder: string
    description: string
    features: { label: string; included: boolean }[]
}

const PLANS: Plan[] = [
    {
        id: 'free',
        name: 'Basic',
        priceMonthly: 0,
        priceYearly: 0,
        color: '#7A746A',
        colorSoft: '#F5F0E6',
        colorBorder: '#E8E2D8',
        description: 'Get started with essential booking features.',
        features: [
            { label: 'Book up to 2 appointments/month', included: true },
            { label: 'Browse nearby barbers', included: true },
            { label: 'Basic appointment reminders', included: true },
            { label: 'Home service bookings', included: false },
            { label: 'Priority barber matching', included: false },
            { label: 'Exclusive member discounts', included: false },
            { label: 'Dedicated support', included: false },
            { label: 'Early access to new features', included: false },
        ],
    },
    {
        id: 'pro',
        name: 'Pro',
        badge: 'POPULAR',
        priceMonthly: 199,
        priceYearly: 1799,
        color: '#B8892A',
        colorSoft: '#FFF4DC',
        colorBorder: '#E8C97A',
        description: 'Everything you need for a flawless grooming routine.',
        features: [
            { label: 'Unlimited appointments', included: true },
            { label: 'Browse nearby barbers', included: true },
            { label: 'Smart appointment reminders', included: true },
            { label: 'Home service bookings', included: true },
            { label: 'Priority barber matching', included: true },
            { label: 'Exclusive member discounts', included: true },
            { label: 'Dedicated support', included: false },
            { label: 'Early access to new features', included: false },
        ],
    },
    {
        id: 'elite',
        name: 'Elite',
        badge: 'BEST VALUE',
        priceMonthly: 399,
        priceYearly: 3499,
        color: '#1A1612',
        colorSoft: '#F0EBE3',
        colorBorder: '#C8B89A',
        description: 'The ultimate premium barbershop experience.',
        features: [
            { label: 'Unlimited appointments', included: true },
            { label: 'Browse nearby barbers', included: true },
            { label: 'Smart appointment reminders', included: true },
            { label: 'Home service bookings', included: true },
            { label: 'Priority barber matching', included: true },
            { label: 'Exclusive member discounts', included: true },
            { label: 'Dedicated support', included: true },
            { label: 'Early access to new features', included: true },
        ],
    },
]

const PERKS = [
    { icon: 'cut-outline', label: 'Unlimited Cuts' },
    { icon: 'home-outline', label: 'Home Service' },
    { icon: 'pricetag-outline', label: 'Member Discounts' },
    { icon: 'flash-outline', label: 'Priority Booking' },
]

// ── Feature row ────────────────────────────────────────
const FeatureRow = ({
    label,
    included,
    accent,
}: {
    label: string
    included: boolean
    accent: string
}) => (
    <View style={styles.featureRow}>
        <View style={[
            styles.featureIconCircle,
            included
                ? { backgroundColor: accent + '22', borderColor: accent + '55' }
                : { backgroundColor: '#F5F0E6', borderColor: '#E8E2D8' },
        ]}>
            <Ionicons
                name={included ? 'checkmark' : 'close'}
                size={13}
                color={included ? accent : '#C8C0B0'}
            />
        </View>
        <AppText
            variant="body"
            style={[styles.featureLabel, !included && styles.featureLabelDim]}
        >
            {label}
        </AppText>
    </View>
)

// ── Plan card ──────────────────────────────────────────
const PlanCard = ({
    plan,
    isYearly,
    isSelected,
    isCurrent,
    onSelect,
}: {
    plan: Plan
    isYearly: boolean
    isSelected: boolean
    isCurrent: boolean
    onSelect: () => void
}) => {
    const price = isYearly ? plan.priceYearly : plan.priceMonthly
    const scaleAnim = useRef(new Animated.Value(isSelected ? 1 : 0.97)).current

    useEffect(() => {
        Animated.spring(scaleAnim, {
            toValue: isSelected ? 1 : 0.97,
            useNativeDriver: true,
            tension: 120,
            friction: 8,
        }).start()
    }, [isSelected])

    return (
        <Animated.View style={[{ transform: [{ scale: scaleAnim }] }]}>
            <TouchableOpacity
                style={[
                    styles.planCard,
                    isSelected && {
                        borderColor: plan.color,
                        borderWidth: 2,
                        ...Platform.select({
                            ios: {
                                shadowColor: plan.color,
                                shadowOpacity: 0.22,
                                shadowRadius: 14,
                            },
                        }),
                    },
                ]}
                onPress={onSelect}
                activeOpacity={0.88}
            >
                {/* Top strip */}
                {isSelected && (
                    <View style={[styles.planTopStrip, { backgroundColor: plan.color }]} />
                )}

                {/* Header row */}
                <View style={styles.planHeader}>
                    <View>
                        <View style={styles.planNameRow}>
                            <AppText variant="heading" style={[styles.planName, { color: plan.color }]}>
                                {plan.name}
                            </AppText>
                            {plan.badge && (
                                <View style={[styles.planBadge, { backgroundColor: plan.color }]}>
                                    <AppText variant="body" style={styles.planBadgeText}>
                                        {plan.badge}
                                    </AppText>
                                </View>
                            )}
                            {isCurrent && (
                                <View style={styles.currentBadge}>
                                    <AppText variant="body" style={styles.currentBadgeText}>
                                        ACTIVE
                                    </AppText>
                                </View>
                            )}
                        </View>
                        <AppText variant="body" style={styles.planDesc}>
                            {plan.description}
                        </AppText>
                    </View>
                </View>

                {/* Price */}
                <View style={styles.priceRow}>
                    {price === 0 ? (
                        <AppText variant="heading" style={[styles.priceAmount, { color: plan.color }]}>
                            FREE
                        </AppText>
                    ) : (
                        <View style={styles.priceFlex}>
                            <AppText variant="body" style={styles.priceCurrency}>₹</AppText>
                            <AppText variant="heading" style={[styles.priceAmount, { color: plan.color }]}>
                                {price}
                            </AppText>
                            <AppText variant="body" style={styles.pricePer}>
                                /{isYearly ? 'yr' : 'mo'}
                            </AppText>
                        </View>
                    )}
                    {isYearly && price > 0 && (
                        <View style={[styles.savingPill, { backgroundColor: plan.colorSoft, borderColor: plan.colorBorder }]}>
                            <AppText variant="body" style={[styles.savingText, { color: plan.color }]}>
                                Save ₹{(plan.priceMonthly * 12) - plan.priceYearly}
                            </AppText>
                        </View>
                    )}
                </View>

                {/* Divider */}
                <View style={styles.planDivider} />

                {/* Features */}
                <View style={styles.featureList}>
                    {plan.features.map((f, i) => (
                        <FeatureRow key={i} label={f.label} included={f.included} accent={plan.color} />
                    ))}
                </View>
            </TouchableOpacity>
        </Animated.View>
    )
}

// ── Main screen ────────────────────────────────────────
export default function MembershipPlan() {
    const [isYearly, setIsYearly] = useState(false)
    const [selectedId, setSelectedId] = useState<string>('pro')
    const currentPlanId = 'free'  // mock: user is on free plan

    const headerAnim = useRef(new Animated.Value(0)).current
    const bodyAnim = useRef(new Animated.Value(0)).current
    const toggleSlide = useRef(new Animated.Value(0)).current

    useEffect(() => {
        Animated.stagger(120, [
            Animated.spring(headerAnim, { toValue: 1, useNativeDriver: true, tension: 70, friction: 9 }),
            Animated.spring(bodyAnim, { toValue: 1, useNativeDriver: true, tension: 60, friction: 10 }),
        ]).start()
    }, [])

    const handleToggle = () => {
        const next = !isYearly
        setIsYearly(next)
        Animated.spring(toggleSlide, {
            toValue: next ? 1 : 0,
            useNativeDriver: true,
            tension: 140,
            friction: 10,
        }).start()
    }

    const handleSubscribe = () => {
        const plan = PLANS.find(p => p.id === selectedId)
        if (!plan) return
        if (selectedId === currentPlanId) {
            Alert.alert('Already Active', `You are already on the ${plan.name} plan.`)
            return
        }
        Alert.alert(
            `Upgrade to ${plan.name}`,
            `You'll be charged ₹${isYearly ? plan.priceYearly : plan.priceMonthly} ${isYearly ? 'per year' : 'per month'}.`,
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Subscribe', onPress: () => Alert.alert('Success 🎉', `Welcome to ${plan.name}!`) },
            ]
        )
    }

    const selectedPlan = PLANS.find(p => p.id === selectedId)!

    const thumbTranslate = toggleSlide.interpolate({
        inputRange: [0, 1],
        outputRange: [2, 42],
    })

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" backgroundColor="#FAFAF8" />

            <AppHeader title={'Membership'} />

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
                        <Ionicons name="ribbon" size={34} color={GOLD} />
                        <View style={styles.heroRing1} />
                        <View style={styles.heroRing2} />
                    </View>
                    <AppText variant="heading" style={styles.heroTitle}>
                        Level Up Your{'\n'}Grooming Game
                    </AppText>
                    <View style={styles.goldBar} />
                    <AppText variant="body" style={styles.heroSub}>
                        Choose a plan that fits your lifestyle and save more every month.
                    </AppText>

                    {/* Perks strip */}
                    <View style={styles.perksRow}>
                        {PERKS.map((p) => (
                            <View key={p.label} style={styles.perkItem}>
                                <View style={styles.perkIconCircle}>
                                    <Ionicons name={p.icon as any} size={16} color={GOLD} />
                                </View>
                                <AppText variant="body" style={styles.perkLabel}>{p.label}</AppText>
                            </View>
                        ))}
                    </View>
                </Animated.View>

                {/* ── BILLING TOGGLE ── */}
                <Animated.View
                    style={[
                        styles.toggleWrapper,
                        {
                            opacity: bodyAnim,
                            transform: [{
                                translateY: bodyAnim.interpolate({
                                    inputRange: [0, 1], outputRange: [20, 0],
                                }),
                            }],
                        },
                    ]}
                >
                    <AppText variant="medium" style={[styles.toggleLabel, !isYearly && styles.toggleLabelActive]}>
                        Monthly
                    </AppText>

                    <TouchableOpacity style={styles.toggleTrack} onPress={handleToggle} activeOpacity={0.85}>
                        <Animated.View style={[styles.toggleThumb, { transform: [{ translateX: thumbTranslate }] }]} />
                    </TouchableOpacity>

                    <View style={styles.toggleYearlyRow}>
                        <AppText variant="medium" style={[styles.toggleLabel, isYearly && styles.toggleLabelActive]}>
                            Yearly
                        </AppText>
                        <View style={styles.saveBadge}>
                            <AppText variant="body" style={styles.saveBadgeText}>UP TO 25% OFF</AppText>
                        </View>
                    </View>
                </Animated.View>

                {/* ── PLAN CARDS ── */}
                <Animated.View
                    style={{
                        opacity: bodyAnim,
                        transform: [{
                            translateY: bodyAnim.interpolate({
                                inputRange: [0, 1], outputRange: [28, 0],
                            }),
                        }],
                    }}
                >
                    {PLANS.map(plan => (
                        <PlanCard
                            key={plan.id}
                            plan={plan}
                            isYearly={isYearly}
                            isSelected={selectedId === plan.id}
                            isCurrent={currentPlanId === plan.id}
                            onSelect={() => setSelectedId(plan.id)}
                        />
                    ))}
                </Animated.View>

                {/* ── STICKY CTA ── */}
                {selectedId !== currentPlanId && (
                    <View style={styles.ctaWrapper}>
                        <TouchableOpacity style={styles.ctaBtn} onPress={handleSubscribe} activeOpacity={0.85}>
                            <AppText variant="heading" style={styles.ctaBtnText}>
                                Get {selectedPlan.name}  →
                            </AppText>
                        </TouchableOpacity>
                        <AppText variant="body" style={styles.ctaNote}>
                            Cancel anytime · No hidden charges
                        </AppText>
                    </View>
                )}

                <View style={{ height: 32 }} />
            </ScrollView>
        </SafeAreaView>
    )
}