import React, { useState } from 'react'
import {
    Text,
    View,
    TouchableOpacity,
    TextInput,
    Alert,
    ScrollView,
    Modal,
    FlatList,
    StatusBar,
    SafeAreaView,
    Platform,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import styles from './ManageAddressStyles'
import AppHeader from '@/components/common/AppHeader'

const GOLD = '#B8892A'
const INK = '#1A1612'

interface Address {
    id: string
    type: string
    street: string
    city: string
    state: string
    zipCode: string
    country: string
    isDefault: boolean
}

const TYPE_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
    Home: 'home-outline',
    Work: 'briefcase-outline',
    Other: 'location-outline',
}

const ManageAddress = () => {
    const [addresses, setAddresses] = useState<Address[]>([
        {
            id: '1',
            type: 'Home',
            street: '123 Main Street',
            city: 'New York',
            state: 'NY',
            zipCode: '10001',
            country: 'USA',
            isDefault: true,
        },
        {
            id: '2',
            type: 'Work',
            street: '456 Business Ave',
            city: 'Los Angeles',
            state: 'CA',
            zipCode: '90001',
            country: 'USA',
            isDefault: false,
        },
        {
            id: '3',
            type: 'Other',
            street: '789 Park Avenue',
            city: 'Chicago',
            state: 'IL',
            zipCode: '60601',
            country: 'USA',
            isDefault: false,
        },
    ])

    const [searchQuery, setSearchQuery] = useState('')
    const [modalVisible, setModalVisible] = useState(false)
    const [editingAddress, setEditingAddress] = useState<Address | null>(null)
    const [formData, setFormData] = useState({
        type: 'Home', street: '', city: '', state: '', zipCode: '', country: '',
    })

    const openAddModal = () => {
        setEditingAddress(null)
        setFormData({ type: 'Home', street: '', city: '', state: '', zipCode: '', country: '' })
        setModalVisible(true)
    }

    const openEditModal = (addr: Address) => {
        setEditingAddress(addr)
        setFormData({ type: addr.type, street: addr.street, city: addr.city, state: addr.state, zipCode: addr.zipCode, country: addr.country })
        setModalVisible(true)
    }

    const saveAddress = () => {
        if (!formData.street || !formData.city || !formData.state || !formData.zipCode || !formData.country) {
            Alert.alert('Incomplete', 'Please fill all fields')
            return
        }
        if (editingAddress) {
            setAddresses(prev => prev.map(a => a.id === editingAddress.id ? { ...a, ...formData } : a))
        } else {
            setAddresses(prev => [...prev, { id: Date.now().toString(), ...formData, isDefault: prev.length === 0 }])
        }
        setModalVisible(false)
    }

    const deleteAddress = (id: string) => {
        Alert.alert('Delete Address', 'Remove this address?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Delete', style: 'destructive', onPress: () => setAddresses(prev => prev.filter(a => a.id !== id)) },
        ])
    }

    const setDefault = (id: string) => {
        setAddresses(prev => prev.map(a => ({ ...a, isDefault: a.id === id })))
    }

    const filtered = searchQuery.trim()
        ? addresses.filter(a =>
            [a.type, a.street, a.city, a.state, a.zipCode, a.country]
                .some(f => f.toLowerCase().includes(searchQuery.toLowerCase()))
        )
        : addresses

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="dark-content" backgroundColor="#FAFAF8" />

            <AppHeader title={'Manage Address'} />

            {/* ── SEARCH BAR ── */}
            <View style={styles.searchWrapper}>
                <Ionicons name="search-outline" size={18} color={GOLD} style={styles.searchIcon} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Type an address or place"
                    placeholderTextColor="#A09880"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    selectionColor={GOLD}
                />
                {searchQuery.length > 0 && (
                    <TouchableOpacity onPress={() => setSearchQuery('')}>
                        <Ionicons name="close-circle" size={18} color="#C8C0B0" />
                    </TouchableOpacity>
                )}
            </View>

            <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

                {/* ── QUICK ACTIONS BLOCK ── */}
                <View style={styles.quickBlock}>
                    {/* Use current location */}
                    <TouchableOpacity style={styles.quickRow} activeOpacity={0.7}>
                        <View style={styles.quickIconCircle}>
                            <Ionicons name="locate" size={18} color={GOLD} />
                        </View>
                        <View style={styles.quickInfo}>
                            <Text style={styles.quickTitle}>Use current location</Text>
                            <Text style={styles.quickSub} numberOfLines={1}>
                                MX8X+CWH, Rahasujanubi Patti, Uttar Pradesh 274401, India
                            </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={16} color="#C8C0B0" />
                    </TouchableOpacity>

                    <View style={styles.rowDivider} />

                    {/* Add new address */}
                    <TouchableOpacity style={styles.quickRow} onPress={openAddModal} activeOpacity={0.7}>
                        <View style={[styles.quickIconCircle, styles.quickIconCircleAdd]}>
                            <Ionicons name="add" size={20} color={GOLD} />
                        </View>
                        <Text style={styles.addAddressLabel}>Add Address</Text>
                        <Ionicons name="chevron-forward" size={16} color="#C8C0B0" />
                    </TouchableOpacity>
                </View>

                {/* ── SAVED ADDRESSES ── */}
                {filtered.length > 0 && (
                    <View style={styles.sectionBlock}>
                        <Text style={styles.sectionTitle}>SAVED ADDRESSES</Text>

                        {filtered.map((item, index) => (
                            <View key={item.id}>
                                <View style={styles.addressRow}>
                                    {/* Type icon */}
                                    <View style={styles.addrIconCircle}>
                                        <Ionicons
                                            name={TYPE_ICONS[item.type] ?? 'location-outline'}
                                            size={18}
                                            color={GOLD}
                                        />
                                    </View>

                                    {/* Address info */}
                                    <TouchableOpacity style={styles.addrInfo} activeOpacity={0.7}>
                                        <View style={styles.addrTopRow}>
                                            <Text style={styles.addrType}>{item.type}</Text>
                                            {item.isDefault && (
                                                <View style={styles.defaultBadge}>
                                                    <Text style={styles.defaultBadgeText}>DEFAULT</Text>
                                                </View>
                                            )}
                                        </View>
                                        <Text style={styles.addrStreet} numberOfLines={1}>
                                            {item.street}
                                        </Text>
                                        <Text style={styles.addrCity} numberOfLines={1}>
                                            {item.city}, {item.state} {item.zipCode}
                                        </Text>
                                    </TouchableOpacity>

                                    {/* Actions */}
                                    <View style={styles.addrActions}>
                                        <TouchableOpacity
                                            style={styles.actionIcon}
                                            onPress={() => openEditModal(item)}
                                        >
                                            <Ionicons name="pencil-outline" size={16} color={GOLD} />
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            style={styles.actionIcon}
                                            onPress={() => deleteAddress(item.id)}
                                        >
                                            <Ionicons name="trash-outline" size={16} color="#C0392B" />
                                        </TouchableOpacity>
                                    </View>
                                </View>

                                {/* Set as default link */}
                                {!item.isDefault && (
                                    <TouchableOpacity
                                        style={styles.setDefaultBtn}
                                        onPress={() => setDefault(item.id)}
                                    >
                                        <Text style={styles.setDefaultText}>Set as default</Text>
                                    </TouchableOpacity>
                                )}

                                {index < filtered.length - 1 && <View style={styles.rowDivider} />}
                            </View>
                        ))}
                    </View>
                )}

                {/* ── EMPTY SEARCH STATE ── */}
                {searchQuery.length > 0 && filtered.length === 0 && (
                    <View style={styles.emptyState}>
                        <Ionicons name="search-outline" size={36} color="#D5CFC5" />
                        <Text style={styles.emptyTitle}>No results found</Text>
                        <Text style={styles.emptySub}>Try a different keyword</Text>
                    </View>
                )}

                <View style={{ height: 40 }} />
            </ScrollView>

            {/* ── ADD / EDIT MODAL ── */}
            <Modal
                animationType="slide"
                transparent
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalSheet}>
                        {/* Handle bar */}
                        <View style={styles.sheetHandle} />

                        {/* Modal header */}
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>
                                {editingAddress ? 'Edit Address' : 'Add New Address'}
                            </Text>
                            <TouchableOpacity
                                style={styles.modalCloseBtn}
                                onPress={() => setModalVisible(false)}
                            >
                                <Ionicons name="close" size={18} color={INK} />
                            </TouchableOpacity>
                        </View>

                        {/* Gold accent line */}
                        <View style={styles.modalAccentLine} />

                        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.modalScroll}>

                            {/* Type selector */}
                            <Text style={styles.inputLabel}>Address Type</Text>
                            <View style={styles.typeRow}>
                                {['Home', 'Work', 'Other'].map((type) => (
                                    <TouchableOpacity
                                        key={type}
                                        style={[styles.typeBtn, formData.type === type && styles.typeBtnActive]}
                                        onPress={() => setFormData(f => ({ ...f, type }))}
                                    >
                                        <Ionicons
                                            name={TYPE_ICONS[type]}
                                            size={16}
                                            color={formData.type === type ? '#FFFFFF' : GOLD}
                                        />
                                        <Text style={[styles.typeBtnText, formData.type === type && styles.typeBtnTextActive]}>
                                            {type}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>

                            {/* Street */}
                            <Text style={styles.inputLabel}>Street Address</Text>
                            <TextInput
                                style={styles.input}
                                value={formData.street}
                                onChangeText={t => setFormData(f => ({ ...f, street: t }))}
                                placeholder="Enter street address"
                                placeholderTextColor="#A09880"
                                selectionColor={GOLD}
                            />

                            {/* City + State */}
                            <View style={styles.inputRow}>
                                <View style={styles.inputHalf}>
                                    <Text style={styles.inputLabel}>City</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={formData.city}
                                        onChangeText={t => setFormData(f => ({ ...f, city: t }))}
                                        placeholder="City"
                                        placeholderTextColor="#A09880"
                                        selectionColor={GOLD}
                                    />
                                </View>
                                <View style={styles.inputHalf}>
                                    <Text style={styles.inputLabel}>State</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={formData.state}
                                        onChangeText={t => setFormData(f => ({ ...f, state: t }))}
                                        placeholder="State"
                                        placeholderTextColor="#A09880"
                                        selectionColor={GOLD}
                                    />
                                </View>
                            </View>

                            {/* ZIP + Country */}
                            <View style={styles.inputRow}>
                                <View style={styles.inputHalf}>
                                    <Text style={styles.inputLabel}>ZIP Code</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={formData.zipCode}
                                        onChangeText={t => setFormData(f => ({ ...f, zipCode: t }))}
                                        placeholder="ZIP"
                                        placeholderTextColor="#A09880"
                                        keyboardType="numeric"
                                        selectionColor={GOLD}
                                    />
                                </View>
                                <View style={styles.inputHalf}>
                                    <Text style={styles.inputLabel}>Country</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={formData.country}
                                        onChangeText={t => setFormData(f => ({ ...f, country: t }))}
                                        placeholder="Country"
                                        placeholderTextColor="#A09880"
                                        selectionColor={GOLD}
                                    />
                                </View>
                            </View>

                            {/* Save button */}
                            <TouchableOpacity style={styles.saveBtn} onPress={saveAddress} activeOpacity={0.85}>
                                <Text style={styles.saveBtnText}>
                                    {editingAddress ? 'UPDATE ADDRESS' : 'SAVE ADDRESS'}
                                </Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    )
}

export default ManageAddress