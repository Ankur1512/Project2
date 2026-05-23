import React, { useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function Index() {
    const router = useRouter();

    useEffect(() => {
        const check = async () => {
            try {
                const seen = await AsyncStorage.getItem("onboardingDone");

                if (seen) {
                    router.replace("/(tabs)");
                } else {
                    router.replace("/onboarding");
                }
            } catch (error) {
                router.replace("/onboarding");
            }
        };

        check();
    }, []);

    return null;
}