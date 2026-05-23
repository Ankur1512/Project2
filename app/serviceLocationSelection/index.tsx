import React, { useState } from "react";
import {
    View,
    Text,
    SafeAreaView,
    TouchableOpacity,
    TextInput,
    ScrollView,
    ActivityIndicator,
    Alert,
} from "react-native";
import * as Location from "expo-location";
import { Ionicons } from "@expo/vector-icons";
import AppHeader from "@/components/common/AppHeader";
import { locationStyles as S, GOLD } from "./locationStyles";
import ServiceTypeModal from "@/components/Servicetypemodal/Servicetypemodal";
import AppButton from "@/components/common/AppButton";

type SavedLocation = {
    id: string;
    label: string;
    address: string;
    icon: keyof typeof Ionicons.glyphMap;
};

const SAVED: SavedLocation[] = [
    { id: "home", label: "Home", address: "Shivpur, Varanasi — 221003", icon: "home-outline" },
    { id: "work", label: "Work", address: "Sigra, Varanasi — 221010", icon: "briefcase-outline" },
    { id: "assi", label: "Assi Ghat", address: "Assi, Varanasi — 221005", icon: "location-outline" },
];

export default function LocationSelector() {
    const [selectedId, setSelectedId] = useState<string>("home");
    const [searchQuery, setSearchQuery] = useState("");
    const [gpsLoading, setGpsLoading] = useState(false);
    const [gpsAddress, setGpsAddress] = useState<string | null>(null);
    const [modalVisible, setModalVisible] = useState(false);

    const filtered = SAVED.filter((loc) =>
        loc.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.address.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const activeAddress =
        selectedId === "gps" && gpsAddress
            ? gpsAddress
            : SAVED.find((l) => l.id === selectedId)?.address ?? "";

    const handleFetchLocation = async () => {
        try {
            setGpsLoading(true);
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== "granted") {
                Alert.alert("Permission denied", "Please allow location access in your device settings.");
                return;
            }
            const coords = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
            const [place] = await Location.reverseGeocodeAsync({
                latitude: coords.coords.latitude,
                longitude: coords.coords.longitude,
            });
            const formatted = [place.name, place.street, place.city, place.postalCode]
                .filter(Boolean).join(", ");
            setGpsAddress(formatted);
            setSelectedId("gps");
        } catch {
            Alert.alert("Error", "Could not fetch your location. Please try again.");
        } finally {
            setGpsLoading(false);
        }
    };

    /* Open ServiceTypeModal when Confirm Location is pressed */
    const handleConfirmLocation = () => {
        if (!activeAddress) return;
        setModalVisible(true);
    };

    return (
        <SafeAreaView style={S.root}>
            <AppHeader title="Select Location" />

            {/* MAP ZONE */}
            <View style={S.mapZone}>
                <View style={{ position: "absolute", inset: 0, opacity: 0.15 }}>
                    {[38, 76, 114, 152].map((y) => (
                        <View key={y} style={{ position: "absolute", top: y, left: 0, right: 0, height: 1, backgroundColor: GOLD }} />
                    ))}
                    {[60, 120, 180, 240, 300].map((x) => (
                        <View key={x} style={{ position: "absolute", left: x, top: 0, bottom: 0, width: 1, backgroundColor: GOLD }} />
                    ))}
                </View>
                <View style={S.pinWrapper}>
                    <View style={S.pinHead}>
                        <Ionicons name="location" size={20} color="#FFF" style={{ transform: [{ rotate: "45deg" }] }} />
                    </View>
                    <View style={S.pinShadow} />
                </View>
                <View style={S.mapBadge}>
                    <Ionicons name="location-outline" size={13} color={GOLD} />
                    <Text style={S.mapBadgeTxt} numberOfLines={1}>
                        {activeAddress || "Select a location"}
                    </Text>
                </View>
            </View>

            {/* BODY */}
            <ScrollView
                style={S.body}
                contentContainerStyle={S.bodyContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {/* SEARCH */}
                <View style={S.searchBox}>
                    <Ionicons name="search-outline" size={18} color="#9A9080" />
                    <TextInput
                        style={S.searchInput}
                        placeholder="Search area, street or locality…"
                        placeholderTextColor="#C0BAB2"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        returnKeyType="search"
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery("")}>
                            <Ionicons name="close-circle" size={18} color="#C0BAB2" />
                        </TouchableOpacity>
                    )}
                </View>

                {/* GPS */}
                <TouchableOpacity
                    activeOpacity={0.8}
                    style={S.gpsBtn}
                    onPress={handleFetchLocation}
                    disabled={gpsLoading}
                >
                    <View style={S.gpsIcon}>
                        {gpsLoading
                            ? <ActivityIndicator color={GOLD} size="small" />
                            : <Ionicons name="navigate-outline" size={22} color={GOLD} />}
                    </View>
                    <View style={S.gpsTextBlock}>
                        <Text style={S.gpsTitle}>
                            {gpsLoading ? "Fetching location…" : "Use my current location"}
                        </Text>
                        <Text style={S.gpsSub}>
                            {gpsAddress ?? "Fetch location automatically via GPS"}
                        </Text>
                    </View>
                    {!gpsLoading && <Ionicons name="chevron-forward" size={18} color={GOLD} />}
                </TouchableOpacity>

                {/* SAVED */}
                <Text style={S.sectionLabel}>Saved locations</Text>

                {filtered.length === 0 ? (
                    <Text style={{ fontSize: 13, color: "#9A9080", marginBottom: 16 }}>
                        No saved locations match your search.
                    </Text>
                ) : (
                    filtered.map((loc) => {
                        const isActive = selectedId === loc.id;
                        return (
                            <TouchableOpacity
                                key={loc.id}
                                activeOpacity={0.8}
                                style={[S.locItem, isActive && S.locItemActive]}
                                onPress={() => setSelectedId(loc.id)}
                            >
                                <View style={[S.locDot, isActive && S.locDotActive]}>
                                    <Ionicons name={loc.icon} size={17} color={isActive ? GOLD : "#9A9080"} />
                                </View>
                                <View style={S.locInfo}>
                                    <Text style={S.locName}>{loc.label}</Text>
                                    <Text style={S.locAddr}>{loc.address}</Text>
                                </View>
                                {isActive
                                    ? <View style={S.locCheck}><Ionicons name="checkmark" size={13} color="#FFF" /></View>
                                    : <View style={S.locRadio} />}
                            </TouchableOpacity>
                        );
                    })
                )}

                {/* CONFIRM → opens modal */}

                <AppButton title={"Confirm Location"} onPress={handleConfirmLocation} />
            </ScrollView>

            {/* SERVICE TYPE MODAL */}
            <ServiceTypeModal
                visible={modalVisible}
                location={activeAddress}
                onClose={() => setModalVisible(false)}
                onChangeLocation={() => setModalVisible(false)}
            />
        </SafeAreaView>
    );
}