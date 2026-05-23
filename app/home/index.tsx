// import React, { useState } from 'react'
// import {
//     View,
//     Text,
//     ScrollView,
//     TextInput,
//     TouchableOpacity,
//     Image,
//     StatusBar,
//     FlatList,
//     Dimensions,
//     Alert,
// } from 'react-native'
// import { LinearGradient } from 'expo-linear-gradient'
// import { Ionicons } from '@expo/vector-icons'
// import AppButton from '@/components/common/AppButton'
// import { styles } from './homeStyles'
// import AppCard from '@/components/common/AppCard'
// import { router } from 'expo-router'

// const { width } = Dimensions.get('window')

// // Updated Sample Data with more details
// const recommendedSalons = [
//     {
//         id: '1',
//         name: 'Raj Hair Salon',
//         rating: 4.6,
//         distance: '25-30 mins',
//         discount: 'FLAT 50% OFF',
//         price: '₹199',
//         originalPrice: '₹399',
//         image: 'https://www.demandforce.com/wp-content/uploads/sites/4/2022/12/salon-owner-with-customer-for-salon-customer-experience.jpg',
//         isOpen: true,
//     },
//     {
//         id: '2',
//         name: 'Relax Massage Center',
//         rating: 4.7,
//         distance: '25-30 mins',
//         discount: 'FLAT 50% OFF',
//         price: '₹299',
//         originalPrice: '₹599',
//         image: 'https://www.wellnessliving.com/knowledge-sharing/wp-content/uploads/2018/11/Attracting-new-salon-customers-hairdryer.jpg',
//         isOpen: true,
//     },
//     {
//         id: '3',
//         name: 'Beard Bros',
//         rating: 4.4,
//         distance: '25-30 mins',
//         discount: 'FLAT 50% OFF',
//         price: '₹249',
//         originalPrice: '₹499',
//         image: 'https://thumbs.dreamstime.com/b/hairstylist-deciding-young-female-customer-what-haircut-to-do-hairdressing-parlor-two-pretty-blondes-discussing-new-97079356.jpg',
//         isOpen: false,
//     },
//     {
//         id: '4',
//         name: 'Urban Clippers',
//         rating: 4.5,
//         distance: '25-30 mins',
//         discount: 'FLAT 50% OFF',
//         price: '₹179',
//         originalPrice: '₹359',
//         image: 'https://www.daysmart.com/salon/wp-content/uploads/sites/2/2023/09/shutterstock_2075358466-1.jpg',
//         isOpen: true,
//     },
// ]

// const nearbyBarbers = [
//     {
//         id: '1',
//         name: 'Raj Hair Salon',
//         rating: 4.6,
//         distance: '1.2 km',
//         services: ['Haircut', 'Shampoo', 'Styling'],
//         price: '₹199',
//         originalPrice: '₹399',
//         discount: '50% OFF',
//         image: 'https://thumbs.dreamstime.com/b/hair-saloon-14380823.jpg',
//         isOpen: true,
//         closingTime: '9:00 PM',
//         cartCount: 0,
//     },
//     {
//         id: '2',
//         name: "Beard View Men's Salon",
//         rating: 4.8,
//         distance: '0.8 km',
//         services: ['Beard Trim', 'Shaving', 'Facial'],
//         price: '₹149',
//         originalPrice: '₹299',
//         discount: '50% OFF',
//         image: 'https://5.imimg.com/data5/ANDROID/Default/2023/5/309799696/OU/XM/VU/25546107/product-jpeg-500x500.jpg',
//         isOpen: true,
//         closingTime: '10:00 PM',
//         cartCount: 0,
//     },
//     {
//         id: '3',
//         name: 'The Hair Factory',
//         rating: 4.5,
//         distance: '2.1 km',
//         services: ['Haircut', 'Color', 'Treatment'],
//         price: '₹299',
//         originalPrice: '₹599',
//         discount: '50% OFF',
//         image: 'https://i.pinimg.com/564x/d0/61/3c/d0613c4f37e0af91b9da329a05db0aba.jpg',
//         isOpen: false,
//         closingTime: '8:00 PM',
//         cartCount: 0,
//     },
//     {
//         id: '4',
//         name: 'Style Studio',
//         rating: 4.7,
//         distance: '1.5 km',
//         services: ['Hair Styling', 'Beard', 'Massage'],
//         price: '₹229',
//         originalPrice: '₹459',
//         discount: '50% OFF',
//         image: 'https://i.ytimg.com/vi/zEadC1hZQ7g/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAqSKm5Jr5KGay6LSEMRltuhC-bpw',
//         isOpen: true,
//         closingTime: '9:30 PM',
//         cartCount: 0,
//     },
// ]

// const categories = ['All', '💇 Haircut', '👨🏻 Beard', '💆 Massage', '👧 Facial', '👨 Shaving', '😎 Styling']

// const HomeScreen = () => {
//     const [selectedCategory, setSelectedCategory] = useState('All')
//     const [selectedTab, setSelectedTab] = useState('At-home')
//     const [cartItems, setCartItems] = useState<{ [key: string]: number }>({})

//     const handleAddToCart = (salonId: string, salonName: string) => {
//         setCartItems(prev => ({
//             ...prev,
//             [salonId]: (prev[salonId] || 0) + 1
//         }))

//         Alert.alert(
//             'Added to Cart',
//             `${salonName} has been added to your cart`,
//             [{ text: 'OK', style: 'default' }]
//         )
//     }

//     const handleRemoveFromCart = (salonId: string) => {
//         setCartItems(prev => {
//             const newCount = (prev[salonId] || 0) - 1
//             if (newCount <= 0) {
//                 const { [salonId]: _, ...rest } = prev
//                 return rest
//             }
//             return { ...prev, [salonId]: newCount }
//         })
//     }

//     const getCartCount = (salonId: string) => {
//         return cartItems[salonId] || 0
//     }

//     const LocationHeader = () => {
//         const [showLocationOptions, setShowLocationOptions] = useState(false)

//         const handleProfileNavigation = () => {
//             router.navigate("/profile")
//         }

//         return (
//             <View style={styles.locationHeader}>
//                 {/* Left Section - 60% */}
//                 <TouchableOpacity
//                     style={styles.locationLeftSection}
//                     onPress={() => setShowLocationOptions(!showLocationOptions)}
//                     activeOpacity={0.7}
//                 >
//                     <View style={styles.locationIconContainer}>
//                         <Ionicons name="location-sharp" size={20} color="#B8892A" />
//                     </View>
//                     <View style={styles.locationInfo}>
//                         <Text style={styles.locationLabel}>📍 Current Location</Text>
//                         <View style={styles.locationRow}>
//                             <Text style={styles.locationName} numberOfLines={1}>
//                                 Business Park, Nagavara, Bengaluru
//                             </Text>
//                             <Ionicons name="chevron-down" size={16} color="#FFD700" />
//                         </View>
//                     </View>
//                 </TouchableOpacity>

//                 {/* Right Section - 40% */}
//                 <View style={styles.locationRightSection}>

//                     <TouchableOpacity style={styles.profileIcon} activeOpacity={0.7} onPress={handleProfileNavigation}>
//                         <LinearGradient
//                             colors={['#B8892A', '#B8892A']}
//                             style={styles.profileGradient}
//                         >
//                             <Ionicons name="person" size={22} color="#fff" />
//                         </LinearGradient>
//                     </TouchableOpacity>
//                 </View>
//             </View>
//         )
//     }

//     const SearchBar = () => (
//         <View style={styles.searchContainer}>
//             <Ionicons name="search-outline" size={20} color="#999" />
//             <TextInput
//                 style={styles.searchInput}
//                 placeholder='Search for salons, services...'
//                 placeholderTextColor="#999"
//             />
//             <TouchableOpacity style={styles.filterButton}>
//                 <Ionicons name="options-outline" size={20} color="#FFD700" />
//             </TouchableOpacity>
//         </View>
//     )

//     const CategoryFilter = () => (
//         <ScrollView
//             horizontal
//             showsHorizontalScrollIndicator={false}
//             style={styles.categoriesContainer}
//         >
//             {categories.map((category) => (
//                 <TouchableOpacity
//                     key={category}
//                     style={[
//                         styles.categoryItem,
//                         selectedCategory === category && styles.categoryItemActive,
//                     ]}
//                     onPress={() => setSelectedCategory(category)}
//                 >
//                     <Text
//                         style={[
//                             styles.categoryText,
//                             selectedCategory === category && styles.categoryTextActive,
//                         ]}
//                     >
//                         {category}
//                     </Text>
//                 </TouchableOpacity>
//             ))}
//         </ScrollView>
//     )

//     const SectionHeader = ({ title, seeAll = false }: { title: string; seeAll?: boolean }) => (
//         <View style={styles.sectionHeader}>
//             <Text style={styles.sectionTitle}>{title}</Text>
//             {seeAll && (
//                 <TouchableOpacity>
//                     <Text style={styles.seeAllText}>See All</Text>
//                 </TouchableOpacity>
//             )}
//         </View>
//     )

//     const renderRecommendedItem = ({ item }: { item: typeof recommendedSalons[0] }) => (
//         <TouchableOpacity style={styles.recommendedCard}>
//             <View style={styles.cardImageContainer}>
//                 <View style={styles.discountTag}>
//                     <Text style={styles.discountTagText}>{item.discount}</Text>
//                 </View>
//                 <Image
//                     source={{ uri: item.image }}
//                     style={styles.cardImage}
//                     resizeMode="cover"
//                 />
//             </View>
//             <View style={styles.cardContent}>
//                 <View style={styles.ratingContainer}>
//                     <Ionicons name="star" size={12} color="#FFD700" />
//                     <Text style={styles.rating}>{item.rating}</Text>
//                     <Text style={styles.distance}> • {item.distance}</Text>
//                 </View>
//                 <Text style={styles.salonName}>{item.name}</Text>
//                 <View style={styles.priceContainer}>
//                     <Text style={styles.currentPrice}>{item.price}</Text>
//                     <Text style={styles.originalPrice}>{item.originalPrice}</Text>
//                 </View>
//                 <AppButton
//                     title="Book Now"
//                     onPress={() => { }}
//                     style={styles.bookNowButton}
//                     textStyle={styles.bookNowButtonText}
//                 />
//             </View>
//         </TouchableOpacity>
//     )

//     const renderNearbyItem = ({ item }: { item: typeof nearbyBarbers[0] }) => {
//         const cartCount = getCartCount(item.id)

//         return (
//             <TouchableOpacity style={styles.nearbyCard} activeOpacity={0.9}>
//                 <LinearGradient
//                     colors={['#FFFFFF', '#FFFEF5']}
//                     style={styles.nearbyCardGradient}
//                 >
//                     <View style={styles.nearbyCardHeader}>
//                         <View style={styles.nearbyCardLeft}>
//                             <View style={styles.salonImageContainer}>
//                                 <Image
//                                     source={{ uri: item.image }}
//                                     style={styles.cardImage}
//                                     resizeMode="cover"
//                                 />
//                                 {!item.isOpen && (
//                                     <View style={styles.closedBadge}>
//                                         <Text style={styles.closedBadgeText}>Closed</Text>
//                                     </View>
//                                 )}
//                             </View>
//                             <View style={styles.salonInfo}>
//                                 <View style={styles.salonNameRow}>
//                                     <Text style={styles.nearbySalonName}>{item.name}</Text>
//                                     {item.isOpen && (
//                                         <View style={styles.openBadge}>
//                                             <Text style={styles.openBadgeText}>Open</Text>
//                                         </View>
//                                     )}
//                                 </View>
//                                 <View style={styles.ratingRow}>
//                                     <Ionicons name="star" size={14} color="#B8892A" />
//                                     <Text style={styles.salonRating}>{item.rating}</Text>
//                                     <Text style={styles.dotSeparator}>•</Text>
//                                     <Ionicons name="location-outline" size={12} color="#999" />
//                                     <Text style={styles.salonDistance}>{item.distance}</Text>
//                                 </View>
//                                 <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.servicesContainer}>
//                                     {item.services.map((service, idx) => (
//                                         <View key={idx} style={styles.serviceTag}>
//                                             <Text style={styles.serviceText}>{service}</Text>
//                                         </View>
//                                     ))}
//                                 </ScrollView>
//                                 <View style={styles.priceRow}>
//                                     <View>
//                                         <Text style={styles.discountBadge}>{item.discount}</Text>
//                                         <View style={styles.priceWrapper}>
//                                             <Text style={styles.currentPrice}>{item.price}</Text>
//                                             <Text style={styles.originalPrice}>{item.originalPrice}</Text>
//                                         </View>
//                                     </View>
//                                     <Text style={styles.closingTime}>Closes: {item.closingTime}</Text>
//                                 </View>
//                             </View>
//                         </View>
//                     </View>

//                     <View style={styles.nearbyCardFooter}>
//                         <TouchableOpacity style={styles.viewMenuButton}>
//                             <Text style={styles.viewMenuText}>View Menu</Text>
//                             <Ionicons name="arrow-forward" size={14} color="#B8892A" />
//                         </TouchableOpacity>

//                         <View style={styles.cartSection}>
//                             {cartCount > 0 ? (
//                                 <View style={styles.quantitySelector}>
//                                     <TouchableOpacity
//                                         style={styles.quantityButton}
//                                         onPress={() => handleRemoveFromCart(item.id)}
//                                     >
//                                         <Ionicons name="remove" size={16} color="#FFD700" />
//                                     </TouchableOpacity>
//                                     <Text style={styles.quantityText}>{cartCount}</Text>
//                                     <TouchableOpacity
//                                         style={styles.quantityButton}
//                                         onPress={() => handleAddToCart(item.id, item.name)}
//                                     >
//                                         <Ionicons name="add" size={16} color="#FFD700" />
//                                     </TouchableOpacity>
//                                 </View>
//                             ) : (
//                                 <AppButton
//                                     title="Add to Cart"
//                                     icon={<Ionicons name="cart-outline" size={16} color="#fff" />}
//                                     onPress={() => handleAddToCart(item.id, item.name)}
//                                     style={styles.addToCartButton}
//                                     textStyle={styles.addToCartButtonText}
//                                 />
//                             )}
//                         </View>
//                     </View>
//                 </LinearGradient>
//             </TouchableOpacity>
//         )
//     }

//     const TabSwitcher = () => (
//         <View style={styles.tabContainer}>
//             <TouchableOpacity
//                 style={[styles.tab, selectedTab === 'At-home' && styles.activeTab]}
//                 onPress={() => setSelectedTab('At-home')}
//             >
//                 <Ionicons
//                     name="home-outline"
//                     size={18}
//                     color={selectedTab === 'At-home' ? '#FFF' : '#666'}
//                 />
//                 <Text style={[styles.tabText, selectedTab === 'At-home' && styles.activeTabText]}>
//                     At-home
//                 </Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//                 style={[styles.tab, selectedTab === 'In-salon' && styles.activeTab]}
//                 onPress={() => setSelectedTab('In-salon')}
//             >
//                 <Ionicons
//                     name="cut-outline"
//                     size={18}
//                     color={selectedTab === 'In-salon' ? '#FFF' : '#666'}
//                 />
//                 <Text style={[styles.tabText, selectedTab === 'In-salon' && styles.activeTabText]}>
//                     In-salon
//                 </Text>
//             </TouchableOpacity>
//         </View>
//     )

//     return (
//         <View style={styles.container}>
//             <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

//             <ScrollView showsVerticalScrollIndicator={false}>
//                 <LocationHeader />
//                 <SearchBar />
//                 <CategoryFilter />

//                 <AppCard title="RECOMMENDED FOR YOU">
//                     {/* <SectionHeader title="RECOMMENDED FOR YOU" seeAll /> */}
//                     <FlatList
//                         data={recommendedSalons}
//                         renderItem={renderRecommendedItem}
//                         keyExtractor={(item) => item.id}
//                         horizontal
//                         showsHorizontalScrollIndicator={false}
//                         style={styles.recommendedList}
//                         contentContainerStyle={styles.recommendedListContent}
//                     />
//                 </AppCard>


//                 <AppCard title="BARBERS NEARBY YOU">
//                     {/* <SectionHeader title="BARBERS NEARBY YOU" seeAll /> */}
//                     <View style={styles.nearbyList}>
//                         {nearbyBarbers.map((item) => (
//                             <View key={item.id}>
//                                 {renderNearbyItem({ item })}
//                             </View>
//                         ))}
//                     </View>
//                 </AppCard>

//                 {/* <TabSwitcher /> */}
//             </ScrollView>
//         </View>
//     )
// }

// export default HomeScreen