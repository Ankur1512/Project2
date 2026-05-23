import React, { useMemo } from "react";
import {
    View,
    Text,
    SafeAreaView,
    ScrollView,
    TouchableOpacity,
    Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import RazorpayCheckout from "react-native-razorpay";
import AppHeader from "@/components/common/AppHeader";
import { GOLD, paymentStyles } from "./paymentStyles";
import AppButton from "@/components/common/AppButton";

/* ─── TYPES ─── */
type BookedService = {
    id: string;
    name: string;
    category: string;
    price: number;
    mrp: number;
    duration: string;
    iconName: keyof typeof Ionicons.glyphMap;
    iconBg: string;
    iconColor: string;
};

/* ─── MOCK DATA
     In production replace with data from your cart/booking context or route params
─── */
const BOOKED: BookedService[] = [
    {
        id: "1",
        name: "Bridal Makeup",
        category: "Bridal",
        price: 2999, mrp: 5999,
        duration: "3–4 hrs",
        iconName: "sparkles-outline",
        iconBg: "#F5E6D3",
        iconColor: "#B8892A",
    },
    {
        id: "2",
        name: "Hair Styling",
        category: "Hair",
        price: 599, mrp: 999,
        duration: "1 hr",
        iconName: "cut-outline",
        iconBg: "#E6EFF5",
        iconColor: "#2A5E8B",
    },
];

const GST_RATE = 0.18;

/* ─── COMPONENT ─── */
export default function PaymentScreen() {
    const router = useRouter();
    const { serviceType, location } = useLocalSearchParams<{
        serviceType: "home" | "shop";
        location: string;
    }>();

    const S = paymentStyles

    /* ── Bill calculation ── */
    const subtotal = useMemo(() => BOOKED.reduce((a, s) => a + s.price, 0), []);
    const totalSaved = useMemo(() => BOOKED.reduce((a, s) => a + (s.mrp - s.price), 0), []);
    const gst = Math.round(subtotal * GST_RATE);
    const total = subtotal + gst;

    /* ── Razorpay ── */
    const handlePayNow = async () => {
        const options = {
            description: "Beauty Service Booking",
            image: "https://your-logo-url.png",   // replace with your app logo URL
            currency: "INR",
            key: "rzp_test_XXXXXXXXXXXXXXXX",      // replace with your Razorpay Key ID
            amount: total * 100,                   // amount in paise
            name: "Glamour Beauty Studio",
            prefill: {
                email: "customer@example.com",     // pull from auth context
                contact: "9999999999",             // pull from auth context
                name: "Customer Name",
            },
            theme: { color: GOLD },
            notes: {
                serviceType: serviceType ?? "home",
                location: location ?? "",
            },
        };

        try {
            // const data = await RazorpayCheckout.open(options);
            /* Payment success — data.razorpay_payment_id etc. */
            // router.replace({
            //     pathname: "/booking-success",
            //     params: { paymentId: data.razorpay_payment_id },
            // });
        } catch (error: any) {
            /* User cancelled or payment failed */
            if (error?.code !== 2) {           // code 2 = user cancelled
                Alert.alert(
                    "Payment failed",
                    error?.description ?? "Something went wrong. Please try again."
                );
            }
        }
    };

    const isHomeService = !serviceType || serviceType === "home";

    return (
        <SafeAreaView style={S.root}>
            {/* HEADER */}
            <AppHeader
                title="Order summary"
            // rightComponent={
            //     <View style={S.secureBadge}>
            //         <Ionicons name="lock-closed-outline" size={12} color="#2A7A4B" />
            //         <Text style={S.secureBadgeTxt}>Secure</Text>
            //     </View>
            // }
            />

            <ScrollView
                contentContainerStyle={S.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >

                {/* ── SERVICES ── */}
                <View>
                    <Text style={S.sectionLabel}>Services booked</Text>
                    <View style={S.serviceCard}>
                        {BOOKED.map((svc, idx) => (
                            <View key={svc.id}>
                                {/* ROW */}
                                <View style={S.serviceRow}>
                                    <View style={[S.serviceIcon, { backgroundColor: svc.iconBg }]}>
                                        <Ionicons name={svc.iconName} size={22} color={svc.iconColor} />
                                    </View>
                                    <View style={S.serviceBody}>
                                        <Text style={S.serviceName}>{svc.name}</Text>
                                        <View style={S.serviceMeta}>
                                            <View style={S.serviceCatBadge}>
                                                <Text style={S.serviceCatTxt}>{svc.category}</Text>
                                            </View>
                                            <View style={S.serviceDur}>
                                                <Ionicons name="time-outline" size={11} color="#9A9080" />
                                                <Text style={S.serviceDurTxt}>{svc.duration}</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <Text style={S.servicePrice}>₹{svc.price}</Text>
                                </View>

                                {/* SAVINGS FOOTER */}
                                <View style={S.serviceDivider} />
                                <View style={S.serviceFooter}>
                                    <Text style={S.serviceMrp}>₹{svc.mrp}</Text>
                                    <View style={S.saveBadge}>
                                        <Ionicons name="pricetag-outline" size={10} color="#2A7A4B" />
                                        <Text style={S.saveBadgeTxt}>Save ₹{svc.mrp - svc.price}</Text>
                                    </View>
                                </View>

                                {idx < BOOKED.length - 1 && <View style={S.serviceDivider} />}
                            </View>
                        ))}
                    </View>
                </View>

                {/* ── BOOKING DETAILS ── */}
                <View>
                    <Text style={S.sectionLabel}>Booking details</Text>
                    <View style={S.infoCard}>

                        <View style={S.infoRow}>
                            <View style={S.infoIcon}>
                                <Ionicons name="location-outline" size={16} color="#9A9080" />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={S.infoLabel}>Service location</Text>
                                <Text style={S.infoVal} numberOfLines={2}>
                                    {location ?? "Shivpur, Varanasi — 221003"}
                                </Text>
                                <View style={S.infoBadge}>
                                    <Ionicons
                                        name={isHomeService ? "home-outline" : "storefront-outline"}
                                        size={10}
                                        color="#854F0B"
                                    />
                                    <Text style={S.infoBadgeTxt}>
                                        {isHomeService ? "Home service" : "Salon visit"}
                                    </Text>
                                </View>
                            </View>
                        </View>

                        <View style={S.infoDivider} />

                        <View style={S.infoRow}>
                            <View style={S.infoIcon}>
                                <Ionicons name="calendar-outline" size={16} color="#9A9080" />
                            </View>
                            <View>
                                <Text style={S.infoLabel}>Appointment date</Text>
                                <Text style={S.infoVal}>Saturday, 24 May 2026</Text>
                            </View>
                        </View>

                        <View style={S.infoDivider} />

                        <View style={S.infoRow}>
                            <View style={S.infoIcon}>
                                <Ionicons name="time-outline" size={16} color="#9A9080" />
                            </View>
                            <View>
                                <Text style={S.infoLabel}>Time slot</Text>
                                <Text style={S.infoVal}>10:00 AM — 2:00 PM</Text>
                            </View>
                        </View>

                    </View>
                </View>

                {/* ── PROMO CODE ── */}
                <TouchableOpacity activeOpacity={0.8} style={S.promoRow}>
                    <View style={S.promoIcon}>
                        <Ionicons name="ticket-outline" size={17} color={GOLD} />
                    </View>
                    <Text style={S.promoTxt}>Apply promo code or gift card</Text>
                    <Ionicons name="chevron-forward" size={16} color={GOLD} />
                </TouchableOpacity>

                {/* ── BILL SUMMARY ── */}
                <View>
                    <Text style={S.sectionLabel}>Bill summary</Text>
                    <View style={S.billCard}>
                        {BOOKED.map((svc) => (
                            <View key={svc.id} style={S.billRow}>
                                <Text style={S.billLabel}>{svc.name}</Text>
                                <Text style={S.billVal}>₹{svc.price}</Text>
                            </View>
                        ))}
                        <View style={S.billRow}>
                            <Text style={S.billLabel}>Platform fee</Text>
                            <Text style={S.billVal}>₹0</Text>
                        </View>
                        <View style={S.billRow}>
                            <Text style={S.billLabel}>GST (18%)</Text>
                            <Text style={S.billVal}>₹{gst}</Text>
                        </View>
                        <View style={S.billRow}>
                            <Text style={S.billLabel}>Discount</Text>
                            <Text style={[S.billVal, S.billGreen]}>−₹{totalSaved}</Text>
                        </View>
                        <View style={S.billDivider} />
                        <View style={S.billTotalRow}>
                            <Text style={S.billTotalLabel}>Total payable</Text>
                            <Text style={S.billTotalAmt}>₹{total}</Text>
                        </View>
                    </View>
                </View>

                {/* ── TRUST BADGES ── */}
                <View style={S.trustRow}>
                    {[
                        { icon: "shield-checkmark-outline", label: "100% secure" },
                        { icon: "refresh-outline", label: "Easy refund" },
                        { icon: "lock-closed-outline", label: "Encrypted" },
                    ].map((t) => (
                        <View key={t.label} style={S.trustItem}>
                            <Ionicons name={t.icon as any} size={13} color="#9A9080" />
                            <Text style={S.trustTxt}>{t.label}</Text>
                        </View>
                    ))}
                </View>

                {/* ── PAY BUTTON → RAZORPAY ── */}
                <View>

                    <AppButton title={`Pay now ₹${total}`} />

                    {/* <View style={S.rzpRow}>
                        <Text style={S.rzpTxt}>Powered by</Text>
                        <Text style={S.rzpLogo}>
                            razor<Text style={S.rzpLogoBlue}>pay</Text>
                        </Text>
                    </View> */}
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}