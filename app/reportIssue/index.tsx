import React, { useState, useRef, useEffect } from 'react'
import {
    View,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Alert,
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
import styles from './ReportIssueStyles'
import AppHeader from '@/components/common/AppHeader'
import AppButton from '@/components/common/AppButton'

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true)
}

const GOLD = '#B8892A'
const INK = '#1A1612'

// ── Category data ──────────────────────────────────────
interface Category {
    id: string
    title: string
    icon: keyof typeof Ionicons.glyphMap
    subIssues: string[]
}

const CATEGORIES: Category[] = [
    {
        id: 'harassment',
        title: 'Harassment or Misconduct',
        icon: 'person-remove-outline',
        subIssues: ['Verbal harassment', 'Physical misconduct', 'Unwanted advances', 'Threatening behaviour'],
    },
    {
        id: 'safety',
        title: 'Safety Concern',
        icon: 'alert-circle-outline',
        subIssues: ['Unsafe environment', 'Unhygienic tools', 'Route deviation', 'Emergency situation'],
    },
    {
        id: 'privacy',
        title: 'Privacy Violation',
        icon: 'shield-outline',
        subIssues: ['Personal info shared', 'Unauthorised photos', 'Stalking behaviour', 'Data misuse'],
    },
    {
        id: 'payment',
        title: 'Payment or Billing',
        icon: 'card-outline',
        subIssues: ['Overcharged', 'Refund not received', 'Duplicate charge', 'Payment failure'],
    },
    {
        id: 'other',
        title: 'Other Issue',
        icon: 'ellipsis-horizontal-circle-outline',
        subIssues: ['General complaint', 'App issue', 'Service quality', 'Other'],
    },
]

// ── Accordion item ─────────────────────────────────────
const AccordionItem = ({
    category,
    isExpanded,
    selectedSubIssue,
    onToggle,
    onSelectSub,
}: {
    category: Category
    isExpanded: boolean
    selectedSubIssue: string | null
    onToggle: () => void
    onSelectSub: (s: string) => void
}) => {
    const rotateAnim = useRef(new Animated.Value(isExpanded ? 1 : 0)).current

    useEffect(() => {
        Animated.timing(rotateAnim, {
            toValue: isExpanded ? 1 : 0,
            duration: 240,
            useNativeDriver: true,
        }).start()
    }, [isExpanded])

    const chevronRotate = rotateAnim.interpolate({
        inputRange: [0, 1], outputRange: ['0deg', '180deg'],
    })

    return (
        <View style={[styles.accordionCard, isExpanded && styles.accordionCardActive]}>
            <TouchableOpacity
                style={styles.accordionHeader}
                onPress={onToggle}
                activeOpacity={0.75}
            >
                <View style={[styles.accordionIconCircle, isExpanded && styles.accordionIconCircleActive]}>
                    <Ionicons
                        name={category.icon}
                        size={18}
                        color={isExpanded ? '#FFFFFF' : GOLD}
                    />
                </View>
                <AppText variant="medium" style={[styles.accordionTitle, isExpanded && styles.accordionTitleActive]}>
                    {category.title}
                </AppText>
                <Animated.View style={{ transform: [{ rotate: chevronRotate }] }}>
                    <Ionicons name="chevron-down" size={16} color={isExpanded ? GOLD : '#C8C0B0'} />
                </Animated.View>
            </TouchableOpacity>

            {isExpanded && (
                <View style={styles.accordionBody}>
                    <View style={styles.chipsRow}>
                        {category.subIssues.map((sub, i) => {
                            const active = selectedSubIssue === sub
                            return (
                                <TouchableOpacity
                                    key={i}
                                    style={[styles.chip, active && styles.chipActive]}
                                    onPress={() => onSelectSub(sub)}
                                    activeOpacity={0.75}
                                >
                                    {active && (
                                        <Ionicons name="checkmark-circle" size={13} color={GOLD} />
                                    )}
                                    <AppText
                                        variant="body"
                                        style={[styles.chipText, active && styles.chipTextActive]}
                                    >
                                        {sub}
                                    </AppText>
                                </TouchableOpacity>
                            )
                        })}
                    </View>
                </View>
            )}
        </View>
    )
}

// ── Main screen ────────────────────────────────────────
export default function ReportIssue() {
    const [expandedId, setExpandedId] = useState<string | null>(null)
    const [selectedSub, setSelectedSub] = useState<string | null>(null)
    const [description, setDescription] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [inputFocused, setInputFocused] = useState(false)

    const heroAnim = useRef(new Animated.Value(0)).current
    const contentAnim = useRef(new Animated.Value(0)).current

    useEffect(() => {
        Animated.stagger(130, [
            Animated.spring(heroAnim, { toValue: 1, useNativeDriver: true, tension: 70, friction: 9 }),
            Animated.spring(contentAnim, { toValue: 1, useNativeDriver: true, tension: 60, friction: 10 }),
        ]).start()
    }, [])

    const handleToggle = (id: string) => {
        LayoutAnimation.configureNext({
            duration: 240,
            create: { type: 'easeInEaseOut', property: 'opacity' },
            update: { type: 'spring', springDamping: 0.85 },
        })
        setExpandedId(prev => (prev === id ? null : id))
        setSelectedSub(null)
    }

    const handleSelectSub = (sub: string) => {
        setSelectedSub(sub)
    }

    const handleSubmit = () => {
        if (!selectedSub) {
            Alert.alert('Selection Required', 'Please select an issue type first.')
            return
        }
        if (!description.trim()) {
            Alert.alert('Description Required', 'Please describe the issue in detail.')
            return
        }
        setIsSubmitting(true)
        setTimeout(() => {
            setIsSubmitting(false)
            Alert.alert(
                'Report Submitted ✓',
                'Thank you for reporting. Our safety team will review it within 24 hours.',
                [{
                    text: 'Done',
                    onPress: () => {
                        setExpandedId(null)
                        setSelectedSub(null)
                        setDescription('')
                        router.back()
                    },
                }]
            )
        }, 1500)
    }

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" backgroundColor="#FAFAF8" />

            {/* ── HEADER ── */}
            {/* <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={22} color={INK} />
                </TouchableOpacity>
                <AppText variant="heading" style={styles.headerTitle}>Report an Issue</AppText>
                <View style={{ width: 38 }} />
            </View> */}

            <AppHeader title={'Report an Issue'} />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scroll}
                keyboardShouldPersistTaps="handled"
            >
                {/* ── HERO ── */}
                <Animated.View
                    style={[
                        styles.hero,
                        {
                            opacity: heroAnim,
                            transform: [{
                                translateY: heroAnim.interpolate({
                                    inputRange: [0, 1], outputRange: [-18, 0],
                                }),
                            }],
                        },
                    ]}
                >
                    <View style={styles.heroIconWrapper}>
                        <Ionicons name="warning" size={34} color={GOLD} />
                        <View style={styles.heroRing1} />
                        <View style={styles.heroRing2} />
                    </View>
                    <AppText variant="heading" style={styles.heroTitle}>Safety First</AppText>
                    <View style={styles.goldBar} />
                    <AppText variant="body" style={styles.heroSub}>
                        Your safety matters. Provide as much detail as possible so we can assist you promptly.
                    </AppText>

                    {/* Trust badges */}
                    <View style={styles.badgeRow}>
                        {[
                            { icon: 'lock-closed-outline', label: 'Confidential' },
                            { icon: 'time-outline', label: 'Reply in 24h' },
                            { icon: 'shield-checkmark-outline', label: 'Reviewed' },
                        ].map(b => (
                            <View key={b.label} style={styles.badge}>
                                <Ionicons name={b.icon as any} size={13} color={GOLD} />
                                <AppText variant="body" style={styles.badgeLabel}>{b.label}</AppText>
                            </View>
                        ))}
                    </View>
                </Animated.View>

                {/* ── CATEGORIES ── */}
                <Animated.View
                    style={{
                        opacity: contentAnim,
                        transform: [{
                            translateY: contentAnim.interpolate({
                                inputRange: [0, 1], outputRange: [20, 0],
                            }),
                        }],
                    }}
                >
                    <View style={styles.sectionHeader}>
                        <View style={styles.sectionAccentLine} />
                        <AppText variant="medium" style={styles.sectionTitle}>Select Issue Type</AppText>
                    </View>

                    <View style={styles.accordionList}>
                        {CATEGORIES.map(cat => (
                            <AccordionItem
                                key={cat.id}
                                category={cat}
                                isExpanded={expandedId === cat.id}
                                selectedSubIssue={selectedSub}
                                onToggle={() => handleToggle(cat.id)}
                                onSelectSub={handleSelectSub}
                            />
                        ))}
                    </View>

                    {/* ── SELECTED SUMMARY ── */}
                    {selectedSub && (
                        <View style={styles.selectedCard}>
                            <View style={styles.selectedIconCircle}>
                                <Ionicons name="checkmark-circle" size={18} color={GOLD} />
                            </View>
                            <View style={styles.selectedInfo}>
                                <AppText variant="body" style={styles.selectedLabel}>Selected issue</AppText>
                                <AppText variant="medium" style={styles.selectedValue}>{selectedSub}</AppText>
                            </View>
                            <TouchableOpacity onPress={() => setSelectedSub(null)}>
                                <Ionicons name="close-circle-outline" size={20} color="#C8C0B0" />
                            </TouchableOpacity>
                        </View>
                    )}

                    {/* ── DESCRIPTION ── */}
                    <View style={styles.sectionHeader}>
                        <View style={styles.sectionAccentLine} />
                        <AppText variant="medium" style={styles.sectionTitle}>Describe the Incident</AppText>
                    </View>

                    <View style={styles.inputWrapper}>
                        <View style={[styles.inputCard, inputFocused && styles.inputCardFocused]}>
                            <TextInput
                                style={styles.textInput}
                                multiline
                                numberOfLines={6}
                                placeholder="Describe what happened — include time, location, and any relevant context..."
                                placeholderTextColor="#A09880"
                                value={description}
                                onChangeText={setDescription}
                                textAlignVertical="top"
                                onFocus={() => setInputFocused(true)}
                                onBlur={() => setInputFocused(false)}
                                selectionColor={GOLD}
                            />
                        </View>

                        {/* Char count */}
                        <AppText variant="body" style={styles.charCount}>
                            {description.length} characters
                        </AppText>

                        {/* Attach */}
                        <TouchableOpacity style={styles.attachBtn} activeOpacity={0.75}>
                            <View style={styles.attachIconCircle}>
                                <Ionicons name="camera-outline" size={17} color={GOLD} />
                            </View>
                            <View>
                                <AppText variant="medium" style={styles.attachTitle}>Add screenshots or photos</AppText>
                                <AppText variant="body" style={styles.attachHint}>Optional · Helps us investigate faster</AppText>
                            </View>
                            <Ionicons name="chevron-forward" size={15} color="#C8C0B0" style={{ marginLeft: 'auto' }} />
                        </TouchableOpacity>
                    </View>

                    {/* ── EMERGENCY NOTE ── */}
                    <View style={styles.emergencyCard}>
                        <View style={styles.emergencyIconCircle}>
                            <Ionicons name="call-outline" size={17} color="#C0392B" />
                        </View>
                        <View style={styles.emergencyInfo}>
                            <AppText variant="medium" style={styles.emergencyTitle}>Emergency?</AppText>
                            <AppText variant="body" style={styles.emergencyText}>
                                Contact local emergency services immediately. This form is for non-emergency concerns only.
                            </AppText>
                        </View>
                    </View>

                    <AppButton
                        title={isSubmitting ? "Submitting…" : "SUBMIT REPORT"}
                        onPress={handleSubmit}
                        disabled={isSubmitting}
                        loading={isSubmitting}
                        style={[
                            styles.submitBtn,
                            isSubmitting && { opacity: 0.65 },
                        ]}
                        icon={
                            !isSubmitting ? (
                                <Ionicons
                                    name="send-outline"
                                    size={18}
                                    color="#FFFFFF"
                                />
                            ) : undefined
                        }
                    />

                    {/* ── FOOTER ── */}
                    <View style={styles.footer}>
                        <Ionicons name="lock-closed-outline" size={12} color="#C8C0B0" />
                        <AppText variant="body" style={styles.footerText}>
                            Your report is confidential · We'll respond within 24 hours
                        </AppText>
                    </View>

                    <View style={{ height: 32 }} />
                </Animated.View>
            </ScrollView>
        </SafeAreaView>
    )
}