import AppText from "@/components/common/AppText";
import { Ionicons } from "@expo/vector-icons";
import { Href, router } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface AppHeaderProps {
    title: string;
    backTo?: Href;
    rightIcons?: React.ReactNode;
}

export default function AppHeader({ title, backTo, rightIcons }: AppHeaderProps) {
    const insets = useSafeAreaInsets();

    const handleBack = () => {
        if (backTo) {
            router.replace(backTo);
        } else {
            router.back();
        }
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top + 8 }]}>

            {/* LEFT */}
            <View style={styles.left}>
                <TouchableOpacity onPress={handleBack} style={styles.backBtn}>
                    <Ionicons name="chevron-back" size={22} color="#1A1612" />
                </TouchableOpacity>

                <AppText variant="subHeading" style={styles.title}>
                    {title}
                </AppText>
            </View>

            {/* RIGHT */}
            <View style={styles.right}>
                {rightIcons}
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingBottom: 10,
        backgroundColor: "#fff",
    },

    left: {
        flexDirection: "row",
        alignItems: "center",
    },

    backBtn: {
        marginRight: 6,
    },

    title: {
        fontSize: 16,
    },

    right: {
        flexDirection: "row",
        alignItems: "center",
        gap: 0,
    },
});