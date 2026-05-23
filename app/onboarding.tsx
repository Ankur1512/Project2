import React, { useState, useRef, useEffect } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    Dimensions,
    Animated,
    StatusBar,
    Platform,
    FlatList,
} from "react-native";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { styles } from "./onBoardingStyles";

const { width, height } = Dimensions.get("window");

const slides = [
    {
        id: "1",
        badge: "DISCOVER",
        title: "Find the Best\nBarbers Near You",
        subtitle: "Browse top-rated barbers in your city, check portfolios, and book in seconds.",
        icon: "✂",
        accent: "#B8892A",
        accentSoft: "#FFF4DC",
        accentBorder: "#E8C97A",
        bg1: "#FFFDF5",
        bg2: "#FFF0C8",
        heroBg: "#FFF8E7",
        floaters: ["✂", "💈", "🪒", "✂", "💈"],
    },
    {
        id: "2",
        badge: "AT YOUR DOOR",
        title: "Home Grooming,\nYour Way",
        subtitle: "Skip the commute. Our expert barbers come to you — fresh cut, zero hassle.",
        icon: "🏠",
        accent: "#1A7A5E",
        accentSoft: "#E4F7F2",
        accentBorder: "#7ED4BE",
        bg1: "#F4FFFC",
        bg2: "#D4F2E8",
        heroBg: "#E8FAF4",
        floaters: ["🏠", "✂", "🪒", "💈", "✂"],
    },
    {
        id: "3",
        badge: "SEAMLESS",
        title: "Pay, Track &\nLook Sharp",
        subtitle: "Secure payments, live booking status, and appointment reminders — all in one place.",
        icon: "💳",
        accent: "#1A5FA8",
        accentSoft: "#E6F0FF",
        accentBorder: "#7AB4F0",
        bg1: "#F5F9FF",
        bg2: "#D6E8FF",
        heroBg: "#E8F1FF",
        floaters: ["💳", "✂", "📱", "💈", "✂"],
    },
];

export default function Onboarding() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const flatListRef = useRef<FlatList>(null);
    const scrollX = useRef(new Animated.Value(0)).current;

    const badgeAnim = useRef(new Animated.Value(0)).current;
    const titleAnim = useRef(new Animated.Value(0)).current;
    const subtitleAnim = useRef(new Animated.Value(0)).current;
    const btnAnim = useRef(new Animated.Value(0)).current;
    const floaterAnims = useRef(
        Array.from({ length: 5 }, () => ({
            x: new Animated.Value(Math.random() * width),
            y: new Animated.Value(Math.random() * (height * 0.5)),
            opacity: new Animated.Value(0),
            scale: new Animated.Value(0.5 + Math.random() * 0.5),
        }))
    ).current;

    const runEntrance = () => {
        badgeAnim.setValue(0);
        titleAnim.setValue(0);
        subtitleAnim.setValue(0);
        btnAnim.setValue(0);

        Animated.stagger(90, [
            Animated.spring(badgeAnim, { toValue: 1, useNativeDriver: true, tension: 80, friction: 8 }),
            Animated.spring(titleAnim, { toValue: 1, useNativeDriver: true, tension: 70, friction: 8 }),
            Animated.spring(subtitleAnim, { toValue: 1, useNativeDriver: true, tension: 70, friction: 9 }),
            Animated.spring(btnAnim, { toValue: 1, useNativeDriver: true, tension: 60, friction: 10 }),
        ]).start();

        floaterAnims.forEach((f, i) => {
            f.opacity.setValue(0);
            f.y.setValue(height * 0.45);
            Animated.parallel([
                Animated.timing(f.opacity, {
                    toValue: 0.14 + Math.random() * 0.1,
                    duration: 600 + i * 120,
                    useNativeDriver: true,
                }),
                Animated.timing(f.y, {
                    toValue: height * 0.04 + Math.random() * (height * 0.32),
                    duration: 2000 + i * 200,
                    useNativeDriver: true,
                }),
            ]).start();
        });
    };

    useEffect(() => {
        runEntrance();
    }, [currentIndex]);

    const handleNext = () => {
        if (currentIndex < slides.length - 1) {
            flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
            setCurrentIndex(currentIndex + 1);
        } else {
            router.replace("/login");
        }
    };

    const handleSkip = () => router.replace("/(tabs)");

    const slide = slides[currentIndex];

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={slide.bg1} />

            {/* ── FULL-BLEED TOP PANEL ── */}
            <View style={styles.panelWrapper}>
                <FlatList
                    ref={flatListRef}
                    data={slides}
                    keyExtractor={(item) => item.id}
                    horizontal
                    pagingEnabled
                    scrollEnabled
                    showsHorizontalScrollIndicator={false}
                    onScroll={Animated.event(
                        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                        { useNativeDriver: false }
                    )}
                    onMomentumScrollEnd={(e) => {
                        const index = Math.round(e.nativeEvent.contentOffset.x / width);
                        setCurrentIndex(index);
                    }}
                    renderItem={({ item, index }) => {
                        const parallaxOffset = scrollX.interpolate({
                            inputRange: [(index - 1) * width, index * width, (index + 1) * width],
                            outputRange: [-width * 0.25, 0, width * 0.25],
                            extrapolate: "clamp",
                        });
                        const panelScale = scrollX.interpolate({
                            inputRange: [(index - 1) * width, index * width, (index + 1) * width],
                            outputRange: [0.88, 1, 0.88],
                            extrapolate: "clamp",
                        });

                        return (
                            <LinearGradient
                                colors={[item.bg1, item.bg2]}
                                style={styles.panelSlide}
                                start={{ x: 0.2, y: 0 }}
                                end={{ x: 0.8, y: 1 }}
                            >
                                {/* Soft tinted glow blob */}
                                <Animated.View
                                    style={[
                                        styles.glowCircle,
                                        {
                                            backgroundColor: item.accentBorder,
                                            transform: [
                                                { translateX: parallaxOffset },
                                                { scale: panelScale },
                                            ],
                                        },
                                    ]}
                                />

                                {/* Dot-grid texture */}
                                <View style={styles.dotGrid} pointerEvents="none">
                                    {Array.from({ length: 48 }).map((_, i) => (
                                        <View
                                            key={i}
                                            style={[styles.gridDot, { backgroundColor: item.accentBorder }]}
                                        />
                                    ))}
                                </View>

                                {/* Floating ambient icons */}
                                {item.floaters.map((f: string, i: number) => (
                                    <Animated.Text
                                        key={i}
                                        style={[
                                            styles.floaterText,
                                            {
                                                left: (width / (item.floaters.length + 1)) * (i + 1) - 20,
                                                opacity: floaterAnims[i].opacity,
                                                transform: [
                                                    { translateY: floaterAnims[i].y },
                                                    { scale: floaterAnims[i].scale },
                                                ],
                                            },
                                        ]}
                                    >
                                        {f}
                                    </Animated.Text>
                                ))}

                                {/* Hero icon */}
                                <Animated.View
                                    style={[
                                        styles.heroIconWrapper,
                                        {
                                            backgroundColor: item.heroBg,
                                            borderColor: item.accentBorder,
                                            transform: [
                                                { translateX: parallaxOffset },
                                                { scale: panelScale },
                                            ],
                                        },
                                    ]}
                                >
                                    <Text style={styles.heroIcon}>{item.icon}</Text>
                                    <View style={[styles.iconRing, { borderColor: item.accentBorder }]} />
                                    <View style={[styles.iconRing2, { borderColor: item.accentBorder }]} />
                                </Animated.View>

                                {/* Diagonal cut — matches drawer */}
                                <View style={[styles.diagonalCut, { backgroundColor: "#FAFAF8" }]} />
                            </LinearGradient>
                        );
                    }}
                />

                {/* Skip */}
                <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
                    <Text style={[styles.skipText, { color: slide.accent }]}>SKIP</Text>
                </TouchableOpacity>

                {/* Step counter */}
                {/* <View style={styles.stepCounter}>
                    <Text style={[styles.stepNum, { color: slide.accent }]}>
                        0{currentIndex + 1}
                    </Text>
                    <Text style={styles.stepTotal}> / 0{slides.length}</Text>
                </View> */}
            </View>

            {/* ── BOTTOM CONTENT DRAWER ── */}
            <View style={styles.drawer}>

                {/* Badge */}
                <Animated.View
                    style={[
                        styles.badge,
                        { backgroundColor: slide.accentSoft, borderColor: slide.accentBorder },
                        {
                            opacity: badgeAnim,
                            transform: [{
                                translateY: badgeAnim.interpolate({
                                    inputRange: [0, 1], outputRange: [12, 0],
                                }),
                            }],
                        },
                    ]}
                >
                    <Text style={[styles.badgeText, { color: slide.accent }]}>{slide.badge}</Text>
                </Animated.View>

                {/* Title */}
                <Animated.Text
                    style={[
                        styles.title,
                        {
                            opacity: titleAnim,
                            transform: [{
                                translateY: titleAnim.interpolate({
                                    inputRange: [0, 1], outputRange: [20, 0],
                                }),
                            }],
                        },
                    ]}
                >
                    {slide.title}
                </Animated.Text>

                {/* Accent line */}
                <View style={[styles.accentLine, { backgroundColor: slide.accent }]} />

                {/* Subtitle */}
                <Animated.Text
                    style={[
                        styles.subtitle,
                        {
                            opacity: subtitleAnim,
                            transform: [{
                                translateY: subtitleAnim.interpolate({
                                    inputRange: [0, 1], outputRange: [16, 0],
                                }),
                            }],
                        },
                    ]}
                >
                    {slide.subtitle}
                </Animated.Text>

                {/* Dots + CTA */}
                <Animated.View
                    style={[
                        styles.ctaRow,
                        {
                            opacity: btnAnim,
                            transform: [{
                                translateY: btnAnim.interpolate({
                                    inputRange: [0, 1], outputRange: [20, 0],
                                }),
                            }],
                        },
                    ]}
                >
                    <View style={styles.dots}>
                        {slides.map((_, i) => (
                            <View
                                key={i}
                                style={[
                                    styles.dot,
                                    i === currentIndex
                                        ? { width: 22, backgroundColor: slide.accent }
                                        : { width: 6, backgroundColor: "#D5D0C8" },
                                ]}
                            />
                        ))}
                    </View>

                    <TouchableOpacity
                        onPress={handleNext}
                        activeOpacity={0.85}
                        style={[styles.ctaBtn, { backgroundColor: slide.accent }]}
                    >
                        <Text style={styles.ctaBtnText}>
                            {currentIndex === slides.length - 1 ? "GET STARTED" : "NEXT  →"}
                        </Text>
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </View>
    );
}