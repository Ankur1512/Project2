import { StyleSheet, Dimensions, Platform } from 'react-native'

const { width } = Dimensions.get('window')

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },

    // Location Header
    locationHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'ios' ? 60 : 40,
        paddingBottom: 16,
        backgroundColor: '#FFFFFF',
    },
    // Add these styles to your existing homeStyles object

    // Left Section (60%)
    locationLeftSection: {
        flex: 0.6,
        flexDirection: 'row',
        alignItems: 'center',
    },

    locationIconContainer: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#FFF9E6',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },

    locationInfo: {
        flex: 1,
    },

    locationLabel: {
        fontSize: 11,
        color: '#B8892A',
        fontWeight: '600',
        marginBottom: 2,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },

    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    locationName: {
        fontSize: 13,
        color: '#333',
        fontWeight: '600',
        flex: 1,
        width: width - 100,
    },

    dropdownIcon: {
        marginLeft: 4,
        padding: 2,
    },

    // Right Section (40%)
    locationRightSection: {
        flex: 0.4,
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: 12,
    },

    iconButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#F5F5F5',
        justifyContent: 'center',
        alignItems: 'center',
    },

    notificationIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#FFF9E6',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },

    notificationBadge: {
        position: 'absolute',
        top: -2,
        right: -2,
        backgroundColor: '#FF4444',
        borderRadius: 10,
        minWidth: 18,
        height: 18,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 4,
        borderWidth: 2,
        borderColor: '#FFFFFF',

    },

    notificationBadgeText: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: 'bold',
    },

    profileIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        overflow: 'hidden',
    },

    profileGradient: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },

    profileImage: {
        width: '100%',
        height: '100%',
        borderRadius: 18,
    },

    onlineDot: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#4CAF50',
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    // Search Bar
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        marginHorizontal: 20,
        marginBottom: 20,
        paddingHorizontal: 16,
        borderRadius: 12,
        height: 48,
    },

    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#333',
        marginLeft: 12,
    },

    filterButton: {
        padding: 8,
    },

    // Categories
    categoriesContainer: {
        paddingHorizontal: 20,
        marginBottom: 24,
    },

    categoryItem: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#F5F5F5',
        marginRight: 12,
    },

    categoryItemActive: {
        backgroundColor: '#B8892A',
    },

    categoryText: {
        fontSize: 14,
        color: '#666',
        fontWeight: '500',
    },

    categoryTextActive: {
        color: '#FFFFFF',
    },

    // Section Header
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 16,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A1A1A',
    },

    seeAllText: {
        fontSize: 14,
        color: '#FFD700',
        fontWeight: '600',
    },

    // Recommended Cards
    recommendedList: {
        marginBottom: 8,
    },

    recommendedListContent: {
        // paddingHorizontal: 16,
    },

    recommendedCard: {
        width: 180,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        marginHorizontal: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#F0F0F0',
        marginBottom: 4,
    },

    cardImageContainer: {
        position: 'relative',
    },

    discountTag: {
        position: 'absolute',
        top: 10,
        left: 10,
        backgroundColor: '#FF4444',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
        zIndex: 1,
    },

    discountTagText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: 'bold',
    },

    cardImagePlaceholder: {
        width: '100%',
        height: 140,
        backgroundColor: '#FFF9E6',
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },

    cardContent: {
        padding: 12,
    },

    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },

    rating: {
        fontSize: 12,
        color: '#FFD700',
        fontWeight: '600',
        marginLeft: 4,
    },

    distance: {
        fontSize: 11,
        color: '#999',
        marginLeft: 4,
    },

    salonName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: 6,
    },

    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },

    currentPrice: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#FFD700',
    },

    originalPrice: {
        fontSize: 12,
        color: '#999',
        textDecorationLine: 'line-through',
        marginLeft: 6,
    },

    bookNowButton: {
        backgroundColor: '#B8892A',
        paddingVertical: 6,
        borderRadius: 8,
    },

    bookNowButtonText: {
        fontSize: 12,
        fontWeight: '600',
    },
    nearbyList: {
        marginBottom: 50,
    },
    cardImage: {
        width: 180,
        height: 120,
        borderRadius: 12,
    },
    nearbyCard: {
        marginBottom: 16,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 4,
    },

    nearbyCardGradient: {
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: '#F5F5F5',
    },

    nearbyCardHeader: {
        marginBottom: 16,
    },

    nearbyCardLeft: {
        flexDirection: 'row',
    },

    salonImageContainer: {
        position: 'relative',
        marginRight: 16,
    },

    salonImagePlaceholder: {
        width: 80,
        height: 80,
        borderRadius: 12,
        backgroundColor: '#FFF9E6',
        justifyContent: 'center',
        alignItems: 'center',
    },

    closedBadge: {
        position: 'absolute',
        bottom: -5,
        right: -5,
        backgroundColor: '#999',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 6,
    },

    closedBadgeText: {
        color: '#FFF',
        fontSize: 8,
        fontWeight: 'bold',
    },

    salonInfo: {
        flex: 1,
    },

    salonNameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },

    nearbySalonName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1A1A1A',
        marginRight: 8,
    },

    openBadge: {
        backgroundColor: '#4CAF50',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
    },

    openBadgeText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: '600',
    },

    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },

    salonRating: {
        fontSize: 13,
        color: '#666',
        marginLeft: 4,
        fontWeight: '600',
    },

    dotSeparator: {
        marginHorizontal: 6,
        color: '#CCC',
    },

    salonDistance: {
        fontSize: 12,
        color: '#999',
        marginLeft: 4,
    },

    servicesContainer: {
        flexDirection: 'row',
        marginBottom: 10,
    },

    serviceTag: {
        backgroundColor: '#F5F5F5',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        marginRight: 6,
    },

    serviceText: {
        fontSize: 10,
        color: '#666',
    },

    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
    },

    discountBadge: {
        fontSize: 11,
        color: '#FF4444',
        fontWeight: '700',
        marginBottom: 4,
    },

    priceWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    closingTime: {
        fontSize: 11,
        color: '#999',
    },

    nearbyCardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
        paddingTop: 12,
    },

    viewMenuButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    viewMenuText: {
        fontSize: 13,
        color: '#B8892A',
        fontWeight: '600',
        marginRight: 4,
    },

    cartSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    addToCartButton: {
        backgroundColor: '#B8892A',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
    },

    addToCartButtonText: {
        fontSize: 12,
        fontWeight: '600',
        marginLeft: 4,
    },

    quantitySelector: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF9E6',
        borderRadius: 8,
        paddingVertical: 4,
        paddingHorizontal: 8,
    },

    quantityButton: {
        width: 28,
        height: 28,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFF',
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#FFD700',
    },

    quantityText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#FFD700',
        marginHorizontal: 12,
    },

    // Tab Switcher
    tabContainer: {
        flexDirection: 'row',
        marginHorizontal: 20,
        marginBottom: 30,
        backgroundColor: '#F5F5F5',
        borderRadius: 12,
        padding: 4,
    },

    tab: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 10,
        gap: 8,
    },

    activeTab: {
        backgroundColor: '#FFD700',
    },

    tabText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
    },

    activeTabText: {
        color: '#FFFFFF',
    },
})