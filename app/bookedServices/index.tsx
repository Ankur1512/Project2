import React, { useMemo } from "react";
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AppHeader from "@/components/common/AppHeader";
import { bookedServicesStyles as S, GOLD } from "./bookedServicesStyles";
import { router } from "expo-router";
import AppButton from "@/components/common/AppButton";

/* ── DATA ── */
const BOOKED_SERVICES = [
    {
        id: "1",
        name: "Bridal Makeup",
        category: "Bridal",
        price: 2999,
        mrp: 5999,
        duration: "3–4 hrs",
        rating: 4.9,
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkrjTPhKnjSBq64KXrsKlJUIBUNdVL-ICD7w&s",
    },
    {
        id: "2",
        name: "Hair Styling",
        category: "Hair",
        price: 599,
        mrp: 999,
        duration: "1 hr",
        rating: 4.6,
        image:
            "https://static.vecteezy.com/system/resources/thumbnails/068/978/436/small/a-man-with-a-beard-and-short-hair-is-wearing-a-black-jacket-photo.jpeg",
    },
];

/* ── COMPONENT ── */
const BookedServices = () => {
    const subtotal = useMemo(() => BOOKED_SERVICES.reduce((a, i) => a + i.price, 0), []);
    const totalSaved = useMemo(() => BOOKED_SERVICES.reduce((a, i) => a + (i.mrp - i.price), 0), []);
    const totalDuration = "4–5 hrs";

    /* ── Summary bar at the top ── */
    const SummaryBar = () => (
        <View style={S.summaryBar}>
            <View style={S.stat}>
                <Text style={S.statLabel}>Services</Text>
                <Text style={S.statValue}>{BOOKED_SERVICES.length}</Text>
            </View>
            <View style={S.stat}>
                <Text style={S.statLabel}>Duration</Text>
                <Text style={S.statValue}>{totalDuration}</Text>
            </View>
            <View style={S.stat}>
                <Text style={S.statLabel}>Total</Text>
                <Text style={S.statValueGold}>₹{subtotal}</Text>
            </View>
        </View>
    );

    /* ── Each service card ── */
    const renderCard = ({ item }: { item: typeof BOOKED_SERVICES[0] }) => {
        const saved = item.mrp - item.price;
        return (
            <View style={S.card}>
                {/* TOP ROW — image + details + remove */}
                <View style={S.cardTop}>
                    <Image
                        source={{ uri: item.image }}
                        style={S.image}
                        resizeMode="cover"
                    />

                    <View style={S.details}>
                        <Text style={S.name}>{item.name}</Text>

                        {/* Category badge */}
                        <View style={S.categoryBadge}>
                            <Text style={S.categoryTxt}>{item.category}</Text>
                        </View>

                        {/* Duration + Rating pills */}
                        <View style={S.metaRow}>
                            <View style={S.metaPill}>
                                <Ionicons name="time-outline" size={12} color="#9A9080" />
                                <Text style={S.metaTxt}>{item.duration}</Text>
                            </View>
                            <View style={S.metaPill}>
                                <Ionicons name="star" size={12} color="#E8A020" />
                                <Text style={S.metaTxt}>{item.rating}</Text>
                            </View>
                        </View>

                        <Text style={S.price}>₹{item.price}</Text>
                    </View>

                    {/* Remove button */}
                    <TouchableOpacity activeOpacity={0.8} style={S.removeBtn}>
                        <Ionicons name="trash-outline" size={17} color="#E53935" />
                    </TouchableOpacity>
                </View>

                {/* DIVIDER */}
                <View style={S.cardDivider} />

                {/* FOOTER — savings badge + MRP */}
                <View style={S.cardFooter}>
                    <View style={S.discountTag}>
                        <Ionicons name="pricetag-outline" size={11} color="#2A7A4B" />
                        <Text style={S.discountTxt}>Save ₹{saved}</Text>
                    </View>
                    <Text style={S.mrpTxt}>₹{item.mrp}</Text>
                </View>
            </View>
        );
    };

    return (
        <View style={S.root}>
            {/* HEADER */}
            <AppHeader title="Booked Services" />

            <FlatList
                data={BOOKED_SERVICES}
                keyExtractor={(item) => item.id}
                renderItem={renderCard}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={S.content}
                ListHeaderComponent={<SummaryBar />}
            />

            {/* BOTTOM PANEL */}
            <View style={S.bottomPanel}>
                {/* Promo code row */}
                {/* <TouchableOpacity activeOpacity={0.8} style={S.promoRow}>
                    <View style={S.promoIcon}>
                        <Ionicons name="ticket-outline" size={17} color={GOLD} />
                    </View>
                    <Text style={S.promoTxt}>Apply promo code or gift card</Text>
                    <Ionicons name="chevron-forward" size={16} color={GOLD} />
                </TouchableOpacity> */}

                {/* Bill breakdown */}
                {/* <View style={S.billRow}>
                    <Text style={S.billLabel}>Subtotal</Text>
                    <Text style={S.billValue}>₹{subtotal}</Text>
                </View>
                <View style={S.billRow}>
                    <Text style={S.billLabel}>Platform fee</Text>
                    <Text style={S.billValue}>₹0</Text>
                </View>
                <View style={S.billRow}>
                    <Text style={S.billLabel}>You save</Text>
                    <Text style={S.billValueGreen}>−₹{totalSaved}</Text>
                </View>

                <View style={S.billDivider} />
               
                <View style={S.totalRow}>
                    <Text style={S.totalLabel}>Total payable</Text>
                    <Text style={S.totalAmt}>₹{subtotal}</Text>
                </View> */}

                <AppButton title={"Continue Booking"} onPress={() => {
                    router.navigate("/serviceLocationSelection")
                }} />
            </View>
        </View>
    );
};

export default BookedServices;