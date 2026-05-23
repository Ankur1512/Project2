import React, { useState } from "react";
import {
    Modal,
    View,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { GOLD, serviceTypeModalStyles } from "./Servicetypemodalstyles";
import AppButton from "../common/AppButton";

/* ── TYPES ── */
export type ServiceType = "home" | "shop";

type Props = {
    visible: boolean;
    location: string;           // e.g. "Shivpur, Varanasi — 221003"
    onClose: () => void;
    onChangeLocation?: () => void;
};

/* ── OPTION DATA ── */
const OPTIONS: {
    id: ServiceType;
    title: string;
    desc: string;
    icon: keyof typeof Ionicons.glyphMap;
    badgeText: string;
    badgeIcon: keyof typeof Ionicons.glyphMap;
    badgeVariant: "green" | "amber";
}[] = [
        {
            id: "home",
            title: "Home service",
            desc: "Our professional comes to your location at the scheduled time",
            icon: "home-outline",
            badgeText: "At your doorstep",
            badgeIcon: "location-outline",
            badgeVariant: "green",
        },
        {
            id: "shop",
            title: "Visit the salon",
            desc: "Come to our studio and enjoy a full in-salon experience",
            icon: "storefront-outline",
            badgeText: "Walk-in available",
            badgeIcon: "time-outline",
            badgeVariant: "amber",
        },
    ];

/* ── COMPONENT ── */
export default function ServiceTypeModal({
    visible,
    location,
    onClose,
    onChangeLocation,
}: Props) {
    const router = useRouter();
    const [selected, setSelected] = useState<ServiceType>("home");

    const S = serviceTypeModalStyles

    const handleProceed = () => {
        onClose();
        /* Pass selected type and navigate to payment */
        router.push({
            pathname: "/servicePayment",
            params: { serviceType: selected, location },
        });
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
            statusBarTranslucent
        >
            {/* Tap backdrop to dismiss */}
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={S.backdrop}>
                    {/* Stop tap propagation inside sheet */}
                    <TouchableWithoutFeedback>
                        <View style={S.sheet}>

                            {/* DRAG HANDLE */}
                            <View style={S.handleRow}>
                                <View style={S.handle} />
                            </View>

                            {/* HEADER */}
                            <View style={S.header}>
                                <Text style={S.title}>
                                    How would you like the service?
                                </Text>
                                <Text style={S.subtitle}>
                                    Choose where you want your beauty service done
                                </Text>
                            </View>

                            {/* OPTIONS */}
                            <View style={S.optionsList}>
                                {OPTIONS.map((opt) => {
                                    const isActive = selected === opt.id;
                                    const badgeTxtStyle =
                                        opt.badgeVariant === "green"
                                            ? S.optionBadgeTxtGreen
                                            : S.optionBadgeTxtAmber;
                                    const badgeBgStyle =
                                        opt.badgeVariant === "green"
                                            ? S.optionBadgeGreen
                                            : S.optionBadgeAmber;

                                    return (
                                        <TouchableOpacity
                                            key={opt.id}
                                            activeOpacity={0.85}
                                            onPress={() => setSelected(opt.id)}
                                            style={[
                                                S.optionCard,
                                                isActive && S.optionCardActive,
                                            ]}
                                        >
                                            {/* ICON */}
                                            <View
                                                style={[
                                                    S.optionIcon,
                                                    isActive && S.optionIconActive,
                                                ]}
                                            >
                                                <Ionicons
                                                    name={opt.icon}
                                                    size={26}
                                                    color={isActive ? GOLD : "#9A9080"}
                                                />
                                            </View>

                                            {/* TEXT */}
                                            <View style={S.optionBody}>
                                                <Text style={S.optionTitle}>
                                                    {opt.title}
                                                </Text>
                                                <Text style={S.optionDesc}>
                                                    {opt.desc}
                                                </Text>

                                                <View
                                                    style={[
                                                        S.optionBadge,
                                                        badgeBgStyle,
                                                    ]}
                                                >
                                                    <Ionicons
                                                        name={opt.badgeIcon}
                                                        size={10}
                                                        color={
                                                            opt.badgeVariant === "green"
                                                                ? "#2A7A4B"
                                                                : "#854F0B"
                                                        }
                                                    />
                                                    <Text style={badgeTxtStyle}>
                                                        {opt.id === "home"
                                                            ? location
                                                            : opt.badgeText}
                                                    </Text>
                                                </View>
                                            </View>

                                            {/* RADIO */}
                                            <View
                                                style={[
                                                    S.radio,
                                                    isActive && S.radioActive,
                                                ]}
                                            >
                                                {isActive && (
                                                    <Ionicons
                                                        name="checkmark"
                                                        size={14}
                                                        color="#FFF"
                                                    />
                                                )}
                                            </View>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>

                            {/* LOCATION STRIP */}
                            <View style={S.locStrip}>
                                <Ionicons
                                    name="location-outline"
                                    size={18}
                                    color={GOLD}
                                />
                                <View style={{ flex: 1 }}>
                                    <Text style={S.locStripLabel}>
                                        Selected location
                                    </Text>
                                    <Text style={S.locStripAddr} numberOfLines={1}>
                                        {location}
                                    </Text>
                                </View>
                                {onChangeLocation && (
                                    <TouchableOpacity onPress={onChangeLocation}>
                                        <Ionicons
                                            name="create-outline"
                                            size={17}
                                            color={GOLD}
                                        />
                                    </TouchableOpacity>
                                )}
                            </View>

                            <AppButton title={"Proceed to Payment"} style={S.ctaBtn} onPress={handleProceed} />

                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
}