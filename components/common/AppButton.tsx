import React from "react";
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    View,
    Image,
    ViewStyle,
    TextStyle,
    ImageSourcePropType,
    Platform,
    StyleProp,
} from "react-native";
import { Href, router } from "expo-router";

interface AppButtonProps {
    title: string;
    onPress?: () => void;
    navigateTo?: Href;

    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;

    disabled?: boolean;
    loading?: boolean;

    icon?: React.ReactNode; // ✅ for vector icons
    imageSource?: ImageSourcePropType; // ✅ for images
    iconPosition?: "left" | "right";
}

export default function AppButton({
    title,
    onPress,
    navigateTo,
    style,
    textStyle,
    disabled,
    loading,
    icon,
    imageSource,
    iconPosition = "left",
}: AppButtonProps) {
    const handlePress = () => {
        if (navigateTo) {
            router.push(navigateTo);
        } else if (onPress) {
            onPress();
        }
    };

    const renderContent = () => (
        <View style={styles.content}>

            {/* LEFT ICON */}
            {iconPosition === "left" && icon}
            {iconPosition === "left" && imageSource && (
                <Image source={imageSource} style={styles.image} />
            )}

            <Text style={[styles.text, textStyle]}>{title}</Text>

            {/* RIGHT ICON */}
            {iconPosition === "right" && icon}
            {iconPosition === "right" && imageSource && (
                <Image source={imageSource} style={styles.image} />
            )}
        </View>
    );

    return (
        <TouchableOpacity
            style={[styles.button, disabled && styles.disabled, style]}
            onPress={handlePress}
            activeOpacity={0.82}
            disabled={disabled || loading}
        >
            {loading ? (
                <ActivityIndicator color="#FFFFFF" />
            ) : (
                renderContent()
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#B8892A",
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",

        ...Platform.select({
            ios: {
                shadowColor: "#B8892A",
                shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.38,
                shadowRadius: 12,
            },
            android: {
                elevation: 8,
            },
        }),
    },

    content: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },

    text: {
        color: "#FFFFFF",
        fontSize: 13,
        fontWeight: "900",
        letterSpacing: 2.5,
    },

    image: {
        width: 18,
        height: 18,
        resizeMode: "contain",
    },

    disabled: {
        opacity: 0.55,
    },
});