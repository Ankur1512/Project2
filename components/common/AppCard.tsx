import AppText from "@/components/common/AppText";
import React from "react";
import {
    StyleProp,
    StyleSheet,
    View,
    ViewStyle,
} from "react-native";

interface AppCardProps {
    children: React.ReactNode;

    title?: string; // ✅ heading inside card

    style?: StyleProp<ViewStyle>;
    padding?: number;
    margin?: number;
    radius?: number;
    backgroundColor?: string;
}

export default function AppCard({
    children,
    title,
    style,
    padding = 16,
    margin = 10,
    radius = 16,
    backgroundColor = "#fff",
}: AppCardProps) {
    return (
        <View
            style={[
                styles.card,
                {
                    padding,
                    margin,
                    borderRadius: radius,
                    backgroundColor,
                },
                style,
            ]}
        >
            {/* 🔥 Heading */}
            {title && (
                <AppText variant="subHeading" style={styles.heading}>
                    {title}
                </AppText>
            )}

            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
        elevation: 3,
    },

    heading: {
        fontSize: 16,
        marginBottom: 12,
        color: "#1F1F1F",
    },
});