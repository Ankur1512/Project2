import AppButton from "@/components/common/AppButton";
import AppText from "@/components/common/AppText";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useRef, useState } from "react";
import {
    Animated,
    Image,
    Keyboard,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View
} from "react-native";
import CountryPicker, { CountryCode } from "react-native-country-picker-modal";
import { styles } from "./loginStyles";
import { auth } from "@/firebase/firebase.config";

export default function LoginScreen() {
    const [phone, setPhone] = useState("");
    const [loading, setLoading] = useState(false);
    const [countryCode, setCountryCode] = useState<CountryCode>("IN");
    const [callingCode, setCallingCode] = useState("91");
    const [isConsentChecked, setIsConsentChecked] = useState(false);

    const bannerHeight = useRef(new Animated.Value(300)).current;

    const handleLogin = async () => {

        try {

            // if (!isConsentChecked) {
            //     alert("Please accept the Terms & Privacy Policy to continue");
            //     return;
            // }

            if (phone.length < 10) {
                alert("Enter valid phone number");
                return;
            }

            setLoading(true);

            const fullPhoneNumber = `+${callingCode}${phone}`;
            console.log(fullPhoneNumber)

            console.log("📱 Sending OTP to:", fullPhoneNumber);

            // 🔥 Firebase OTP Send
            const confirmation = await auth().signInWithPhoneNumber(
                fullPhoneNumber
            );

            console.log("✅ OTP Sent Successfully");

            router.push({
                pathname: "/OtpVerificationScreen",
                params: {
                    phoneNumber: fullPhoneNumber,
                },
            });

            // Temporary global variable
            // Better later: Redux
            global.confirmationResult = confirmation;

        } catch (error: any) {

            console.log("❌ Firebase Login Error:", error);

            if (error.code === 'auth/invalid-phone-number') {
                alert("Invalid phone number");
            } else if (error.code === 'auth/too-many-requests') {
                alert("Too many requests. Try again later.");
            } else {
                alert("Failed to send OTP");
            }

        } finally {
            setLoading(false);
        }
    };

    const onSelectCountry = (country: any) => {
        setCountryCode(country.cca2);
        setCallingCode(country.callingCode[0]);
    };

    const LineWithText = ({ text }: { text: string }) => (
        <View style={styles.lineWithTextContainer}>
            <View style={styles.line} />
            <Text style={styles.lineText}>{text}</Text>
            <View style={styles.line} />
        </View>
    );

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.container}>
                {/* Header */}
                <Animated.View style={[styles.header, { height: bannerHeight }]}>
                    <Image
                        source={require("../../assets/images/loginImage.png")} // 👉 replace with your image
                        style={styles.headerImage}
                    />

                    {/* Dev Skip */}
                    {/* {__DEV__ && (
                        <TouchableOpacity
                            style={styles.devSkipButton}
                            onPress={() => router.replace("/(tabs)")}
                        >
                            <Text style={styles.devSkipText}>Skip</Text>
                        </TouchableOpacity>
                    )} */}
                </Animated.View>

                <AppText variant="heading" style={styles.subtitle}>
                    India’s #1 Barber Booking App
                </AppText>

                <LineWithText text="Log in or sign up" />

                <View style={styles.card}>

                    {/* Phone Input */}
                    <View style={styles.inputRow}>
                        <TouchableOpacity style={styles.countryCodeBox}>
                            <CountryPicker
                                withCallingCode
                                withFlag
                                withFilter
                                countryCode={countryCode}
                                onSelect={onSelectCountry}
                            />
                            <Text style={styles.callingCodeText}>+{callingCode}</Text>
                        </TouchableOpacity>

                        <TextInput
                            style={styles.phoneInput}
                            placeholder="Enter Mobile Number"
                            keyboardType="phone-pad"
                            value={phone}
                            onChangeText={setPhone}
                            maxLength={10}
                        />
                    </View>

                    {/* Button */}
                    <AppButton
                        title="Continue"
                        onPress={handleLogin}
                        loading={loading}
                        textStyle={styles.buttonText}
                    />

                    <LineWithText text="or" />

                    {/* Social Icons (UI only for now) */}
                    <View style={styles.iconRow}>
                        <Image source={require("../../assets/images/google.png")} style={styles.icon} />
                        {/* <Image source={require("../../assets/images/apple.png")} style={styles.icon} />
                        <Image source={require("../../assets/images/email.png")} style={styles.icon} /> */}
                    </View>

                    {/* Checkbox for consent */}

                </View>

                <View style={styles.bottomCard}>
                    <View style={styles.bottomCheckboxContainer}>
                        <TouchableOpacity
                            style={styles.checkboxContainer}
                            onPress={() => setIsConsentChecked(!isConsentChecked)}
                        >
                            <View style={[styles.checkbox, isConsentChecked && styles.checkboxChecked]}>
                                {isConsentChecked && <Text style={styles.checkmark}>✓</Text>}
                            </View>
                            <Text style={styles.consentText}>
                                I agree to the{" "}
                                <Text style={styles.linkText}>Terms of Service</Text> and{" "}
                                <Text style={styles.linkText}>Privacy Policy</Text>
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </TouchableWithoutFeedback>
    );
}