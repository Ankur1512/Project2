import React, { useState, useRef, useEffect } from 'react'
import {
    View,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    TouchableWithoutFeedback,
    Keyboard,
    Alert,
    Animated,
    StatusBar,
    SafeAreaView,
    Platform,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { router, useLocalSearchParams } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import AppText from '@/components/common/AppText'
import AppButton from '@/components/common/AppButton'
import { styles } from './otpStyles'
import AppHeader from '@/components/common/AppHeader'
import { auth } from '@/firebase/firebase.config'

const GOLD = '#B8892A'
const INK = '#1A1612'

export default function OTPScreen() {
    const [otp, setOtp] = useState(['', '', '', '', '', ''])
    const [loading, setLoading] = useState(false)
    const [timer, setTimer] = useState(30)
    const [canResend, setCanResend] = useState(false)
    const [focusedIndex, setFocused] = useState<number | null>(null)

    const inputRefs = useRef<(TextInput | null)[]>([])
    const shakeAnim = useRef(new Animated.Value(0)).current
    const headerAnim = useRef(new Animated.Value(0)).current
    const boxAnim = useRef(new Animated.Value(0)).current
    const bottomAnim = useRef(new Animated.Value(0)).current
    const boxScales = useRef(otp.map(() => new Animated.Value(1))).current

    const { phoneNumber = '' } = useLocalSearchParams<{ phoneNumber: string }>()

    // Entrance
    useEffect(() => {
        Animated.stagger(110, [
            Animated.spring(headerAnim, { toValue: 1, useNativeDriver: true, tension: 70, friction: 9 }),
            Animated.spring(boxAnim, { toValue: 1, useNativeDriver: true, tension: 60, friction: 9 }),
            Animated.spring(bottomAnim, { toValue: 1, useNativeDriver: true, tension: 55, friction: 10 }),
        ]).start()
    }, [])

    // Countdown
    useEffect(() => {
        if (timer === 0) { setCanResend(true); return }
        const id = setInterval(() => setTimer(t => t - 1), 1000)
        return () => clearInterval(id)
    }, [timer])

    const shake = () => {
        shakeAnim.setValue(0)
        Animated.sequence([
            Animated.timing(shakeAnim, { toValue: 10, duration: 55, useNativeDriver: true }),
            Animated.timing(shakeAnim, { toValue: -10, duration: 55, useNativeDriver: true }),
            Animated.timing(shakeAnim, { toValue: 7, duration: 45, useNativeDriver: true }),
            Animated.timing(shakeAnim, { toValue: -7, duration: 45, useNativeDriver: true }),
            Animated.timing(shakeAnim, { toValue: 0, duration: 35, useNativeDriver: true }),
        ]).start()
    }

    const handleChange = (text: string, index: number) => {
        const next = [...otp]
        next[index] = text
        setOtp(next)
        if (text.length === 1) {
            Animated.sequence([
                Animated.spring(boxScales[index], { toValue: 1.15, useNativeDriver: true, tension: 200, friction: 5 }),
                Animated.spring(boxScales[index], { toValue: 1, useNativeDriver: true, tension: 200, friction: 8 }),
            ]).start()
            if (index < 5) inputRefs.current[index + 1]?.focus()
        }
    }

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && index > 0 && !otp[index]) {
            inputRefs.current[index - 1]?.focus()
        }
    }

    const handleVerify = async () => {

        const code = otp.join('');

        if (code.length < 6) {

            shake();

            Alert.alert('Incomplete', 'Enter all 6 digits');

            return;
        }

        try {

            setLoading(true);

            console.log("🔐 Verifying OTP:", code);

            // 🔥 Verify OTP
            const userCredential =
                await global.confirmationResult.confirm(code);

            console.log("✅ OTP VERIFIED SUCCESSFULLY");

            console.log("👤 USER UID:", userCredential.user.uid);

            console.log("📞 PHONE:", userCredential.user.phoneNumber);

            // 🔥 Firebase Token
            const token = await userCredential.user.getIdToken();

            console.log("🪪 FIREBASE TOKEN:", token);

            // 🔥 Optional:
            // Later send token to backend

            Alert.alert(
                "Success",
                "Phone number verified successfully"
            );

            // Navigate
            router.replace('/(tabs)');

        } catch (error: any) {

            console.log("❌ OTP VERIFICATION ERROR:", error);

            if (error.code === 'auth/invalid-verification-code') {

                Alert.alert(
                    'Invalid OTP',
                    'The OTP you entered is incorrect'
                );

            } else if (
                error.code === 'auth/code-expired'
            ) {

                Alert.alert(
                    'OTP Expired',
                    'Please request a new OTP'
                );

            } else {

                Alert.alert(
                    'Verification Failed',
                    'Something went wrong'
                );
            }

            shake();

        } finally {

            setLoading(false);

        }
    };

    const handleResend = async () => {

        if (!canResend) return;

        try {

            setCanResend(false);

            setTimer(30);

            setOtp(['', '', '', '', '', '']);

            inputRefs.current[0]?.focus();

            console.log("📱 Resending OTP to:", phoneNumber);

            const confirmation =
                await auth().signInWithPhoneNumber(
                    phoneNumber as string
                );

            global.confirmationResult = confirmation;

            console.log("✅ OTP Resent Successfully");

            Alert.alert(
                'Code Sent',
                'A new code has been sent'
            );

        } catch (error) {

            console.log("❌ RESEND OTP ERROR:", error);

            Alert.alert(
                'Failed',
                'Could not resend OTP'
            );
        }
    };

    const filled = otp.filter(d => d !== '').length

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" backgroundColor="#FAFAF8" />
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <KeyboardAvoidingView
                    style={styles.flex}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                >

                    <AppHeader title={'Verify Number'} backTo={'/login'} />

                    <View style={styles.content}>

                        {/* ── ICON + TITLE ── */}
                        <Animated.View
                            style={[
                                styles.heroSection,
                                {
                                    opacity: headerAnim,
                                    transform: [{
                                        translateY: headerAnim.interpolate({
                                            inputRange: [0, 1], outputRange: [-20, 0],
                                        }),
                                    }],
                                },
                            ]}
                        >
                            <View style={styles.iconBadge}>
                                <Ionicons name="phone-portrait-outline" size={36} color={GOLD} />
                                <View style={styles.ring1} />
                                <View style={styles.ring2} />
                            </View>

                            <AppText variant="heading" style={styles.title}>
                                Enter OTP
                            </AppText>
                            <View style={styles.accentLine} />

                            <AppText variant="body" style={styles.subtitle}>
                                We sent a 6-digit code to
                            </AppText>

                            <View style={styles.phoneRow}>
                                <AppText variant="medium" style={styles.phoneNumber}>
                                    {phoneNumber || '+91 98765 XXXX'}
                                </AppText>
                                <TouchableOpacity
                                    style={styles.editPill}
                                    onPress={() => router.navigate('/login')}
                                >
                                    <Ionicons name="pencil" size={11} color={GOLD} />
                                    <AppText variant="body" style={styles.editText}>Edit</AppText>
                                </TouchableOpacity>
                            </View>
                        </Animated.View>

                        {/* ── OTP BOXES ── */}
                        <Animated.View
                            style={{
                                opacity: boxAnim,
                                transform: [
                                    {
                                        translateY: boxAnim.interpolate({
                                            inputRange: [0, 1], outputRange: [24, 0],
                                        }),
                                    },
                                    { translateX: shakeAnim },
                                ],
                            }}
                        >
                            {/* Progress bar */}
                            <View style={styles.progressTrack}>
                                <View style={[styles.progressFill, { width: `${(filled / 6) * 100}%` as any }]} />
                            </View>

                            <View style={styles.boxRow}>
                                {otp.map((digit, i) => {
                                    const focused = focusedIndex === i
                                    const filledBox = digit !== ''
                                    return (
                                        <Animated.View key={i} style={{ transform: [{ scale: boxScales[i] }] }}>
                                            <TextInput
                                                ref={r => { inputRefs.current[i] = r }}
                                                style={[
                                                    styles.box,
                                                    focused && styles.boxFocused,
                                                    filledBox && styles.boxFilled,
                                                ]}
                                                value={digit}
                                                onChangeText={t => handleChange(t, i)}
                                                onKeyPress={e => handleKeyPress(e, i)}
                                                onFocus={() => setFocused(i)}
                                                onBlur={() => setFocused(null)}
                                                keyboardType="number-pad"
                                                maxLength={1}
                                                selectTextOnFocus
                                                placeholder="·"
                                                placeholderTextColor="#C8C0B0"
                                                selectionColor={GOLD}
                                            />
                                        </Animated.View>
                                    )
                                })}
                            </View>
                        </Animated.View>

                        {/* ── BOTTOM ── */}
                        <Animated.View
                            style={{
                                opacity: bottomAnim,
                                transform: [{
                                    translateY: bottomAnim.interpolate({
                                        inputRange: [0, 1], outputRange: [28, 0],
                                    }),
                                }],
                            }}
                        >
                            {/* Timer / Resend */}
                            <View style={styles.timerRow}>
                                {!canResend ? (
                                    <AppText variant="body" style={styles.timerText}>
                                        Resend code in{' '}
                                        <AppText variant="medium" style={styles.timerCount}>
                                            0:{timer < 10 ? `0${timer}` : timer}
                                        </AppText>
                                    </AppText>
                                ) : (
                                    <TouchableOpacity
                                        style={styles.resendBtn}
                                        onPress={handleResend}
                                        activeOpacity={0.8}
                                    >
                                        <Ionicons name="refresh-outline" size={14} color={GOLD} />
                                        <AppText variant="medium" style={styles.resendText}>
                                            Resend Code
                                        </AppText>
                                    </TouchableOpacity>
                                )}
                            </View>

                            {/* CTA */}
                            <AppButton
                                title={loading ? 'Verifying…' : 'VERIFY & CONTINUE'}
                                onPress={handleVerify}
                                loading={loading}
                                disabled={loading}
                                textStyle={styles.btnText}
                            />

                            {/* Scissors divider */}
                            <View style={styles.divider}>
                                <View style={styles.dividerLine} />
                                <Ionicons
                                    name="cut-outline"
                                    size={16}
                                    color="#C8C0B0"
                                    style={{ transform: [{ rotate: '90deg' }] }}
                                />
                                <View style={styles.dividerLine} />
                            </View>

                            {/* Help row */}
                            <View style={styles.helpRow}>
                                <AppText variant="body" style={styles.helpText}>
                                    Didn't receive the code?{' '}
                                </AppText>
                                <TouchableOpacity>
                                    <AppText variant="medium" style={styles.helpLink}>
                                        Check SMS settings
                                    </AppText>
                                </TouchableOpacity>
                            </View>

                            {/* Secure note */}
                            <View style={styles.secureNote}>
                                <Ionicons name="lock-closed-outline" size={13} color={GOLD} />
                                <AppText variant="body" style={styles.secureText}>
                                    One-time code — never share it with anyone
                                </AppText>
                            </View>
                        </Animated.View>

                    </View>
                </KeyboardAvoidingView>
            </TouchableWithoutFeedback>
        </SafeAreaView>
    )
}