import React, { useState, useMemo } from "react";
import {
    View,
    Text,
    SafeAreaView,
    FlatList,
    TouchableOpacity,
    TextInput,
    ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import AppHeader from "@/components/common/AppHeader";
import { GOLD, shopSelectorStyles } from "./shopSelectorStyles";
import AppButton from "@/components/common/AppButton";

/* ─── TYPES ─── */
export type Shop = {
    id: string;
    name: string;
    address: string;
    distance: string;          // e.g. "0.4 km"
    eta: string;               // e.g. "5 min walk"
    etaIcon: string;           // "walk-outline" | "car-outline"
    rating: number;
    reviewCount: number;
    isOpen: boolean;
    iconBg: string;
    iconColor: string;
    offeredServices: string[]; // service IDs this shop supports
};

type FilterId = "nearest" | "top_rated" | "price" | "open_now";

/* ─── MOCK DATA — replace with API ─── */
const SHOPS: Shop[] = [
    {
        id: "shop_1",
        name: "Glamour Beauty Studio",
        address: "Shivpur, Varanasi",
        distance: "0.4 km",
        eta: "5 min",
        etaIcon: "walk-outline",
        rating: 4.8,
        reviewCount: 1243,
        isOpen: true,
        iconBg: "#F5E6D3",
        iconColor: GOLD,
        offeredServices: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
    },
    {
        id: "shop_2",
        name: "Raj Hair & Beauty",
        address: "Sigra, Varanasi",
        distance: "1.2 km",
        eta: "8 min",
        etaIcon: "car-outline",
        rating: 4.6,
        reviewCount: 876,
        isOpen: true,
        iconBg: "#E6EFF5",
        iconColor: "#2A5E8B",
        offeredServices: ["1", "2", "5", "6"],
    },
    {
        id: "shop_3",
        name: "Serenity Spa & Salon",
        address: "Lanka, Varanasi",
        distance: "2.1 km",
        eta: "14 min",
        etaIcon: "car-outline",
        rating: 4.9,
        reviewCount: 2100,
        isOpen: true,
        iconBg: "#F0E6F5",
        iconColor: "#6B3A9E",
        offeredServices: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
    },
];

const FILTERS: { id: FilterId; label: string; icon: string }[] = [
    { id: "nearest", label: "Nearest first", icon: "location-outline" },
    { id: "top_rated", label: "Top rated", icon: "star-outline" },
    { id: "price", label: "Price", icon: "cash-outline" },
    { id: "open_now", label: "Open now", icon: "time-outline" },
];

/* ─── COMPONENT ─── */
export default function ShopSelector() {
    const router = useRouter();
    const S = shopSelectorStyles

    /* Receive selected service IDs + names from the previous screen */
    const { serviceIds, serviceNames } = useLocalSearchParams<{
        serviceIds: string;        // JSON.stringify(string[])
        serviceNames: string;      // JSON.stringify(string[])
    }>();

    const bookedServiceIds: string[] = serviceIds ? JSON.parse(serviceIds) : [];
    const bookedServiceNames: string[] = serviceNames ? JSON.parse(serviceNames) : [];

    const [activeFilter, setActiveFilter] = useState<FilterId>("nearest");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedId, setSelectedId] = useState<string>(SHOPS[0].id);

    /* Filter shops: must offer ALL selected services */
    const eligibleShops = useMemo(() =>
        SHOPS.filter((shop) =>
            bookedServiceIds.every((sid) => shop.offeredServices.includes(sid))
        ),
        [bookedServiceIds]
    );

    /* Search + sort */
    const displayedShops = useMemo(() => {
        let list = eligibleShops.filter((s) =>
            s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.address.toLowerCase().includes(searchQuery.toLowerCase())
        );
        if (activeFilter === "top_rated") {
            list = [...list].sort((a, b) => b.rating - a.rating);
        } else if (activeFilter === "open_now") {
            list = list.filter((s) => s.isOpen);
        } else {
            /* nearest — sort by distance string (numeric prefix) */
            list = [...list].sort(
                (a, b) => parseFloat(a.distance) - parseFloat(b.distance)
            );
        }
        return list;
    }, [eligibleShops, activeFilter, searchQuery]);

    const selectedShop = displayedShops.find((s) => s.id === selectedId) ?? displayedShops[0];

    /* Confirm → go to BookedServices screen, passing shop + services */
    const handleConfirm = () => {
        if (!selectedShop) return;
        router.push({
            pathname: "/bookedServices",
            params: {
                shopId: selectedShop.id,
                shopName: selectedShop.name,
                shopAddress: selectedShop.address,
                serviceIds,
                serviceNames,
            },
        });
    };

    /* ── Single shop card ── */
    const renderShop = ({ item }: { item: Shop }) => {
        const isSelected = selectedId === item.id;
        return (
            <TouchableOpacity
                activeOpacity={0.88}
                style={[S.shopCard, isSelected && S.shopCardSelected]}
                onPress={() => setSelectedId(item.id)}
            >
                {/* TOP ROW */}
                <View style={S.shopTop}>
                    <View style={[S.shopThumb, { backgroundColor: item.iconBg }]}>
                        <Ionicons name="storefront-outline" size={26} color={item.iconColor} />
                    </View>

                    <View style={S.shopBody}>
                        <Text style={S.shopName}>{item.name}</Text>
                        <Text style={S.shopAddr}>
                            <Ionicons name="location-outline" size={11} color="#9A9080" />
                            {"  "}{item.address} — {item.distance}
                        </Text>

                        <View style={S.pillsRow}>
                            {/* Rating */}
                            <View style={[S.pill, S.pillRating]}>
                                <Ionicons name="star" size={10} color="#E8A020" />
                                <Text style={S.pillRatingTxt}>
                                    {item.rating} ({item.reviewCount.toLocaleString()})
                                </Text>
                            </View>
                            {/* ETA */}
                            <View style={[S.pill, S.pillDist]}>
                                <Ionicons name={item.etaIcon as any} size={10} color="#5F5E5A" />
                                <Text style={S.pillDistTxt}>{item.eta}</Text>
                            </View>
                            {/* Open */}
                            {item.isOpen && (
                                <View style={[S.pill, S.pillOpen]}>
                                    <Ionicons name="checkmark-circle-outline" size={10} color="#2A7A4B" />
                                    <Text style={S.pillOpenTxt}>Open</Text>
                                </View>
                            )}
                        </View>
                    </View>

                    {/* Radio */}
                    <View style={[S.radio, isSelected && S.radioActive]}>
                        {isSelected && <Ionicons name="checkmark" size={14} color="#FFF" />}
                    </View>
                </View>

                {/* SERVICE TAGS */}
                <View style={S.cardDivider} />
                <View style={S.shopFooter}>
                    <Text style={S.footerLabel}>Offers: </Text>
                    {bookedServiceNames.map((n) => (
                        <View key={n} style={S.svcTag}>
                            <Text style={S.svcTagTxt}>{n}</Text>
                        </View>
                    ))}
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={S.root}>
            <AppHeader title="Choose a salon" />

            {/* SEARCH */}
            <View style={S.searchBar}>
                <View style={S.searchBox}>
                    <Ionicons name="search-outline" size={16} color="#9A9080" />
                    <TextInput
                        style={S.searchInput}
                        placeholder="Search salon name or area…"
                        placeholderTextColor="#C0BAB2"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery("")}>
                            <Ionicons name="close-circle" size={16} color="#C0BAB2" />
                        </TouchableOpacity>
                    )}
                </View>
                <TouchableOpacity style={S.filterBtn}>
                    <Ionicons name="options-outline" size={18} color="#9A9080" />
                </TouchableOpacity>
            </View>

            {/* FILTER CHIPS */}
            <View style={S.chipsOuter}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={S.chipsContent}
                >
                    {FILTERS.map((f) => {
                        const active = activeFilter === f.id;
                        return (
                            <TouchableOpacity
                                key={f.id}
                                activeOpacity={0.8}
                                style={[S.chip, active && S.chipActive]}
                                onPress={() => setActiveFilter(f.id)}
                            >
                                <Ionicons
                                    name={f.icon as any}
                                    size={13}
                                    color={active ? "#FFF" : "#9A9080"}
                                />
                                <Text style={[S.chipTxt, active && S.chipTxtActive]}>
                                    {f.label}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>

            {/* SHOP LIST */}
            <FlatList
                data={displayedShops}
                keyExtractor={(item) => item.id}
                renderItem={renderShop}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={S.listContent}
                ListHeaderComponent={
                    <Text style={S.sectionLabel}>
                        Salons near {bookedServiceNames[0] ? "you" : "Varanasi"}
                    </Text>
                }
                ListEmptyComponent={
                    <View style={S.emptyState}>
                        <Ionicons name="storefront-outline" size={40} color="#C0BAB2" />
                        <Text style={S.emptyTxt}>No salons found</Text>
                        <Text style={S.emptySub}>Try a different filter or search term</Text>
                    </View>
                }
                keyboardShouldPersistTaps="handled"
            />

            {/* CONFIRM CTA */}
            {selectedShop && (
                <View style={S.bottomCta}>
                    <AppButton title={`Continue with ${selectedShop.name}`} onPress={handleConfirm} />
                    {/* bookedServices */}
                </View>
            )}
        </SafeAreaView>
    );
}