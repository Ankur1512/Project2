import React from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    SafeAreaView,
    StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './ProfileStyles';
import { Href, router } from 'expo-router';
import AppHeader from '@/components/common/AppHeader';
import { useAppSelector } from '@/hooks/useRedux';

const GOLD = '#B8892A';
const INK = '#1A1612';

interface MenuItem {
    id: number;
    title: string;
    icon: keyof typeof Ionicons.glyphMap;
    danger?: boolean;
    goto: Href; // ✅ FIXED
}

const menuItems: MenuItem[] = [
    {
        id: 1,
        title: "My Profile",
        icon: "person-outline",
        goto: "/myProfile",
    },
    {
        id: 2,
        title: "My Membership Plan",
        icon: "ribbon-outline",
        goto: "/membershipPlan",
    },
    {
        id: 3,
        title: "Manage Address",
        icon: "location-outline",
        goto: "/manageAddress",
    },
    {
        id: 4,
        title: "About App",
        icon: "information-circle-outline",
        goto: "/aboutApp",
    },
    {
        id: 5,
        title: "Privacy Policy",
        icon: "shield-checkmark-outline",
        goto: "/privacyPolicy",
    },
    {
        id: 6,
        title: "Terms & Conditions",
        icon: "document-text-outline",
        goto: "/termsAndConditions",
    },
    {
        id: 7,
        title: "Report A Safety Issue",
        icon: "warning-outline",
        goto: "/reportIssue",
        danger: true,
    },
    {
        id: 8,
        title: "Raise a Ticket",
        icon: "chatbubble-ellipses-outline",
        goto: "/raiseTicket",
    },
];

interface ActionBtn {
    id: number;
    title: string;
    icon: keyof typeof Ionicons.glyphMap;
}

const actionButtons: ActionBtn[] = [
    { id: 1, title: 'My Bookings', icon: 'calendar-outline' },
    { id: 2, title: 'Refer & Earn', icon: 'gift-outline' },
    { id: 3, title: 'Help & Support', icon: 'headset-outline' },
];

const Profile = () => {
    const profile = useAppSelector(
        state => state.profile.profile
    );

    console.log(
        "👤 PROFILE:",
        profile
    );
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />

            {/* ── HEADER ── */}
            <AppHeader
                title="My Profile"
                rightIcons={
                    <>
                        <TouchableOpacity style={styles.iconButton}>
                            <Ionicons name="notifications-outline" size={20} color={INK} />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.iconButton}>
                            <Ionicons name="settings-outline" size={20} color={INK} />
                        </TouchableOpacity>
                    </>
                }
            />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* ── PROFILE CARD ── */}
                <View style={styles.profileCard}>
                    <View style={styles.avatarWrapper}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>AA</Text>
                        </View>
                        <TouchableOpacity style={styles.editBadge}>
                            <Ionicons name="pencil" size={12} color="#FFFFFF" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.userDetails}>
                        <Text style={styles.userName}>Arman Ali</Text>
                        <View style={styles.detailRow}>
                            <Ionicons name="call-outline" size={14} color={GOLD} />
                            <Text style={styles.detailText}>+91 82997 60673</Text>
                        </View>
                        <View style={styles.detailRow}>
                            <Ionicons name="mail-outline" size={14} color={GOLD} />
                            <Text style={styles.detailText}>aa278012@gmail.com</Text>
                        </View>
                    </View>
                </View>

                {/* Accent line */}
                <View style={styles.accentLine} />

                {/* ── STATS ── */}
                <View style={styles.statsCard}>
                    <View style={styles.statItem}>
                        <Ionicons name="cut-outline" size={17} color={GOLD} />
                        <Text style={styles.statNumber}>12</Text>
                        <Text style={styles.statLabel}>Bookings</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Ionicons name="wallet-outline" size={17} color={GOLD} />
                        <Text style={styles.statNumber}>₹2,500</Text>
                        <Text style={styles.statLabel}>Saved</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Ionicons name="people-outline" size={17} color={GOLD} />
                        <Text style={styles.statNumber}>5</Text>
                        <Text style={styles.statLabel}>Referrals</Text>
                    </View>
                </View>

                {/* ── ACTION BUTTONS ── */}
                <View style={styles.actionRow}>
                    {actionButtons.map((btn) => (
                        <TouchableOpacity key={btn.id} style={styles.actionBtn} activeOpacity={0.75}>
                            <View style={styles.actionIconCircle}>
                                <Ionicons name={btn.icon} size={20} color={GOLD} />
                            </View>
                            <Text style={styles.actionLabel}>{btn.title}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* ── MENU LIST ── */}
                <View style={styles.menuCard}>
                    {menuItems.map((item, index) => (
                        <TouchableOpacity
                            key={item.id}
                            style={[
                                styles.menuItem,
                                index === menuItems.length - 1 && styles.menuItemLast,
                            ]}
                            activeOpacity={0.7}
                            onPress={() => router.push(item?.goto)} // 🔥 ADD THIS
                        >
                            <View
                                style={[
                                    styles.menuIconCircle,
                                    item.danger && styles.menuIconCircleDanger,
                                ]}
                            >
                                <Ionicons
                                    name={item.icon}
                                    size={18}
                                    color={item.danger ? "#C0392B" : GOLD}
                                />
                            </View>

                            <Text
                                style={[
                                    styles.menuLabel,
                                    item.danger && styles.menuLabelDanger,
                                ]}
                            >
                                {item.title}
                            </Text>

                            <Ionicons name="chevron-forward" size={16} color="#C8C0B0" />
                        </TouchableOpacity>
                    ))}
                </View>

                {/* ── LOG OUT ── */}
                <TouchableOpacity style={styles.logoutBtn} activeOpacity={0.8}>
                    <Ionicons name="log-out-outline" size={18} color="#C0392B" />
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>

                <View style={{ height: 32 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

export default Profile;