import React, { useMemo, useState } from "react";
import {
    View,
    Text,
    SafeAreaView,
    TouchableOpacity,
    FlatList,
    ScrollView,
    StatusBar,
    Image,
    TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AppHeader from "@/components/common/AppHeader";
import { mkStyles } from "@/components/css/servicesStyles";
import AppCard from "@/components/common/AppCard";
import AppButton from "@/components/common/AppButton";
import { router } from "expo-router";

/* ─── CONSTANTS ─── */
const GOLD = "#B8892A";

/* ─── CATEGORIES ─── */
const CATEGORIES = [
    { id: "all", label: "All Services", icon: "grid-outline" },
    { id: "bridal", label: "Bridal", icon: "sparkles-outline" },
    { id: "makeup", label: "Makeup", icon: "brush-outline" },
    { id: "hair", label: "Hair", icon: "cut-outline" },
    { id: "spa", label: "Spa", icon: "water-outline" },
    { id: "nail", label: "Nail", icon: "color-palette-outline" },
];

/* ─── SERVICES ─── */
const SERVICES = [
    {
        id: "1",
        name: "Bridal Makeup",
        category: "bridal",
        price: 2999, mrp: 5999,
        duration: "3–4 hrs",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkrjTPhKnjSBq64KXrsKlJUIBUNdVL-ICD7w&s",
        popular: true,
        description: "Complete bridal look with premium products & finishing touch",
        rating: 4.9,
    },
    {
        id: "2",
        name: "Bridal Hair",
        category: "bridal",
        price: 1999, mrp: 3999,
        duration: "2–3 hrs",
        image: "https://images-static.nykaa.com/contentmedia/scms-assets/uploads/images/issue236/Floral-Bridal_27.jpg",
        popular: true,
        description: "Elegant bridal updo & veil styling for your big day",
        rating: 4.8,
    },
    {
        id: "3",
        name: "Party Makeup",
        category: "makeup",
        price: 999, mrp: 1999,
        duration: "1–2 hrs",
        image: "https://content.jdmagicbox.com/v2/comp/jhansi/j5/9999px510.x510.260218152724.y3j5/catalogue/7s98n6an3ezs51s-qnr1jsadv5-250.jpg?cl=10042305",
        popular: false,
        description: "Glamorous look for every special occasion",
        rating: 4.7,
    },
    {
        id: "4",
        name: "Hair Styling",
        category: "hair",
        price: 599, mrp: 999,
        duration: "1 hr",
        image: "https://static.vecteezy.com/system/resources/thumbnails/068/978/436/small/a-man-with-a-beard-and-short-hair-is-wearing-a-black-jacket-photo.jpeg",
        popular: false,
        description: "Professional styling, setting & finishing",
        rating: 4.6,
    },
    {
        id: "5",
        name: "Spa Therapy",
        category: "spa",
        price: 1199, mrp: 2199,
        duration: "2 hrs",
        image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15",
        popular: false,
        description: "Full body massage & deep relaxation",
        rating: 4.8,
    },
    {
        id: "6",
        name: "Nail Art",
        category: "nail",
        price: 349, mrp: 599,
        duration: "45 min",
        image: "https://images.unsplash.com/photo-1604654894610-df63bc536371",
        popular: false,
        description: "Custom nail designs & gel extensions",
        rating: 4.7,
    },
];

/* ─── COMPONENT ─── */
export default function Services() {
    const S = mkStyles();

    const [activeCat, setActiveCat] = useState("all");
    const [search, setSearch] = useState("");
    const [likedServices, setLikedServices] = useState<string[]>([]);
    const [bookedServices, setBookedServices] = useState<string[]>([]);

    const handleBookService = (id: string) => {
        setBookedServices((prev) =>
            prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
        );
    };

    const toggleLike = (id: string) => {
        setLikedServices((prev) =>
            prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
        );
    };

    const filtered = useMemo(() => {
        const byCat =
            activeCat === "all"
                ? SERVICES
                : SERVICES.filter((s) => s.category === activeCat);
        if (!search.trim()) return byCat;
        const q = search.toLowerCase();
        return byCat.filter(
            (s) =>
                s.name.toLowerCase().includes(q) ||
                s.description.toLowerCase().includes(q)
        );
    }, [activeCat, search]);

    const totalBooked = bookedServices.length;

    /* ── Full-width card ── */
    const renderCard = (item: typeof SERVICES[0]) => {
        const isLiked = likedServices.includes(item.id);
        const isBooked = bookedServices.includes(item.id);
        const saved = item.mrp - item.price;

        return (
            <AppCard key={item.id}>
                <TouchableOpacity
                    activeOpacity={0.88}
                    style={S.card}
                >
                    {/* ── IMAGE ZONE ── */}
                    <View style={S.cardImgBox}>
                        <Image
                            source={{ uri: item.image }}
                            style={S.cardImage}
                            resizeMode="cover"
                        />

                        {/* dark gradient layer */}
                        <View style={S.imgOverlayBg} />

                        {/* rating + duration pills on image */}
                        <View style={S.imgOverlay}>
                            <View style={S.ratingPill}>
                                <Ionicons name="star" size={11} color="#FFD700" />
                                <Text style={S.ratingPillTxt}>{item.rating}</Text>
                            </View>
                            <View style={S.durPill}>
                                <Ionicons name="time-outline" size={11} color="rgba(255,255,255,0.9)" />
                                <Text style={S.durPillTxt}>{item.duration}</Text>
                            </View>
                        </View>

                        {/* like button */}
                        <TouchableOpacity
                            style={S.likeBtn}
                            activeOpacity={0.8}
                            onPress={() => toggleLike(item.id)}
                        >
                            <Ionicons
                                name={isLiked ? "heart" : "heart-outline"}
                                size={18}
                                color={isLiked ? "#E53935" : "#555"}
                            />
                        </TouchableOpacity>

                        {/* popular badge */}
                        {item.popular && (
                            <View style={S.popularBadge}>
                                <Text style={S.popularTxt}>Popular</Text>
                            </View>
                        )}
                    </View>

                    {/* ── BODY ── */}
                    <View style={S.cardBody}>
                        <Text style={S.cardName}>{item.name}</Text>

                        {/* category badge */}
                        <View style={S.catBadge}>
                            <Text style={S.catBadgeTxt}>
                                {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                            </Text>
                        </View>

                        <Text style={S.cardDesc} numberOfLines={2}>
                            {item.description}
                        </Text>

                        {/* savings badge */}
                        <View style={S.saveBadge}>
                            <Ionicons name="pricetag-outline" size={10} color="#27500A" />
                            <Text style={S.saveBadgeTxt}>Save ₹{saved.toLocaleString()}</Text>
                        </View>

                        {/* price + book */}
                        <View style={S.priceRow}>
                            <View style={S.priceGroup}>
                                <Text style={S.priceMain}>₹{item.price.toLocaleString()}</Text>
                                <Text style={S.priceMrp}>₹{item.mrp.toLocaleString()}</Text>
                            </View>

                            <AppButton
                                title={isBooked ? "Remove" : "Book"}
                                style={[
                                    S.bookBtn,
                                    isBooked && { backgroundColor: "#E53935" },
                                ]}
                                onPress={() => handleBookService(item.id)}
                            />
                        </View>
                    </View>
                </TouchableOpacity>
            </AppCard>
        );
    };

    /* ── List header ── */
    const Header = () => (
        <>
            {/* SEARCH */}
            <View style={S.studioRow}>
                <View style={S.searchBar}>
                    <Ionicons name="search-outline" size={18} color="#B0A898" />
                    <TextInput
                        placeholder="Search services…"
                        placeholderTextColor="#C8C0B4"
                        value={search}
                        onChangeText={setSearch}
                        style={S.searchInput}
                    />
                    {search.length > 0 && (
                        <TouchableOpacity onPress={() => setSearch("")} activeOpacity={0.7}>
                            <Ionicons name="close-circle" size={18} color="#B0A898" />
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            {/* CATEGORY CHIPS */}
            <View style={S.chipsOuter}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={S.chipsContent}
                    keyboardShouldPersistTaps="handled"
                >
                    {CATEGORIES.map((cat) => {
                        const active = activeCat === cat.id;
                        return (
                            <TouchableOpacity
                                key={cat.id}
                                activeOpacity={0.8}
                                onPress={() => setActiveCat(cat.id)}
                                style={[S.chip, active && S.chipActive]}
                            >
                                <Ionicons
                                    name={cat.icon as any}
                                    size={13}
                                    color={active ? "#FFF" : "#888"}
                                />
                                <Text style={[S.chipTxt, active && S.chipTxtA]}>
                                    {cat.label}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>

            {/* SECTION TITLE */}
            <View style={S.sectionHead}>
                <Text style={S.sectionTitle}>
                    {CATEGORIES.find((c) => c.id === activeCat)?.label}
                </Text>
                <Text style={S.sectionSub}>
                    Handcrafted beauty experiences just for you
                </Text>
            </View>
        </>
    );

    return (
        <SafeAreaView style={S.root}>
            <StatusBar barStyle="dark-content" />

            <AppHeader
                title="Our Services"
                rightIcons={
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>

                        {/* BAG — navigates to shop selector */}
                        <TouchableOpacity
                            activeOpacity={0.8}
                            style={{ position: "relative" }}
                            onPress={() => router.navigate("/serviceShopSelector")}
                        >
                            <Ionicons name="bag-handle-outline" size={22} color={GOLD} />
                            {totalBooked > 0 && (
                                <View
                                    style={{
                                        position: "absolute",
                                        top: -8, right: -10,
                                        minWidth: 18, height: 18,
                                        borderRadius: 9,
                                        backgroundColor: "#E53935",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        paddingHorizontal: 4,
                                    }}
                                >
                                    <Text style={{ color: "#FFF", fontSize: 10, fontWeight: "700" }}>
                                        {totalBooked}
                                    </Text>
                                </View>
                            )}
                        </TouchableOpacity>

                        <Ionicons name="heart-outline" size={20} color={GOLD} />
                        <Ionicons name="share-outline" size={20} color="#555" />
                    </View>
                }
            />

            <FlatList
                data={filtered}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={S.gridRow}>{renderCard(item)}</View>
                )}
                ListHeaderComponent={<Header />}
                contentContainerStyle={S.listContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                ListEmptyComponent={
                    <View style={{ alignItems: "center", paddingVertical: 40 }}>
                        <Ionicons name="search-outline" size={36} color="#C8C0B4" />
                        <Text style={{ fontSize: 14, color: "#9A9080", marginTop: 10, fontWeight: "600" }}>
                            No services match "{search}"
                        </Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}