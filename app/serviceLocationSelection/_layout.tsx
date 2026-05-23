import GradientBackground from "@/components/common/GradientBackground";
import { Stack } from "expo-router";

export default function ServiceLocationSelectionScreen() {
    return (
        <GradientBackground style={{ padding: 0 }}>
            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: "transparent" },
                }}
            />
        </GradientBackground>
    );
}