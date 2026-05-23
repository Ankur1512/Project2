import React, {
    useEffect,
    useState,
} from 'react';

import {
    Text,
    View,
    TextInput,
    TouchableOpacity,
    Image,
    ScrollView,
    Alert,
    SafeAreaView,
    StatusBar,
    ActivityIndicator,
} from 'react-native';

import * as ImagePicker from 'react-native-image-picker';

import {
    Ionicons,
    Feather,
} from '@expo/vector-icons';

import styles from './MyProfileStyles';

import AppButton from '@/components/common/AppButton';
import AppHeader from '@/components/common/AppHeader';


import {
    updateProfile,
} from '@/redux/features/profile/profileThunk';
import { useAppDispatch, useAppSelector } from '@/hooks/useRedux';

const MyProfile = () => {

    // 🔥 Redux
    const dispatch = useAppDispatch();

    const {
        profile,
        loading,
    } = useAppSelector(
        state => state.profile
    );

    // 🔥 Form State
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        birthday: '',
        profilePic: '',
    });

    // 🔥 Auto Fill Existing Profile
    useEffect(() => {

        if (profile) {

            setFormData({
                name: profile?.name || '',
                email: profile?.email || '',
                birthday: profile?.birthday || '',
                profilePic:
                    profile?.profilePic || '',
            });
        }

    }, [profile]);

    // 🔥 Handle Input
    const handleInputChange = (
        field: string,
        value: string
    ) => {

        setFormData(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    // 🔥 Choose Image
    const handleChoosePhoto = async () => {

        try {

            const response =
                await ImagePicker.launchImageLibrary({
                    mediaType: 'photo',
                    quality: 0.8,
                });

            if (response.didCancel) {

                console.log(
                    '⚠️ User cancelled image picker'
                );

                return;
            }

            if (response.errorCode) {

                console.log(
                    '❌ IMAGE PICKER ERROR:',
                    response.errorMessage
                );

                Alert.alert(
                    'Error',
                    response.errorMessage ||
                    'Something went wrong'
                );

                return;
            }

            const uri =
                response.assets?.[0]?.uri;

            if (uri) {

                console.log(
                    '✅ IMAGE SELECTED:',
                    uri
                );

                handleInputChange(
                    'profilePic',
                    uri
                );
            }

        } catch (error) {

            console.log(
                '❌ IMAGE PICKER CRASH:',
                error
            );
        }
    };

    // 🔥 Submit Profile
    const handleSubmit = async () => {

        // Validation
        if (
            !formData.name ||
            !formData.email ||
            !formData.birthday
        ) {

            Alert.alert(
                'Error',
                'Please fill all required fields'
            );

            return;
        }

        // Email Validation
        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(formData.email)) {

            Alert.alert(
                'Error',
                'Please enter valid email'
            );

            return;
        }

        try {

            console.log(
                '🔥 SUBMITTING PROFILE:',
                formData
            );

            // 🔥 Redux Thunk
            await dispatch(
                updateProfile(formData)
            ).unwrap();

            console.log(
                '✅ PROFILE UPDATE SUCCESS'
            );

            Alert.alert(
                'Success',
                'Profile updated successfully!'
            );

        } catch (error) {

            console.log(
                '❌ PROFILE UPDATE FAILED:',
                error
            );

            Alert.alert(
                'Error',
                'Failed to update profile'
            );
        }
    };

    return (

        <SafeAreaView style={styles.safeArea}>

            <StatusBar
                barStyle="dark-content"
                backgroundColor="#FFFFFF"
            />

            <AppHeader title="Edit Profile" />

            <ScrollView
                contentContainerStyle={
                    styles.container
                }
                showsVerticalScrollIndicator={false}
            >

                {/* 🔥 Profile Picture */}
                <View
                    style={styles.profilePicContainer}
                >

                    <View style={styles.avatarWrapper}>

                        {formData.profilePic ? (

                            <Image
                                source={{
                                    uri:
                                        formData.profilePic,
                                }}
                                style={styles.profilePic}
                            />

                        ) : (

                            <View
                                style={
                                    styles.profilePicPlaceholder
                                }
                            >

                                <Ionicons
                                    name="person-outline"
                                    size={50}
                                    color="#B8892A"
                                />

                            </View>
                        )}

                        <TouchableOpacity
                            style={styles.cameraButton}
                            onPress={handleChoosePhoto}
                        >

                            <Feather
                                name="camera"
                                size={13}
                                color="#FFFFFF"
                            />

                        </TouchableOpacity>

                    </View>

                    <TouchableOpacity
                        onPress={handleChoosePhoto}
                    >

                        <Text
                            style={
                                styles.changePhotoText
                            }
                        >
                            Change Profile Photo
                        </Text>

                    </TouchableOpacity>

                </View>

                {/* 🔥 Form */}
                <View style={styles.form}>

                    {/* Name */}
                    <View style={styles.inputGroup}>

                        <View
                            style={
                                styles.labelContainer
                            }
                        >

                            <Ionicons
                                name="person-outline"
                                size={18}
                                color="#B8892A"
                            />

                            <Text style={styles.label}>
                                Full Name
                            </Text>

                            <Text
                                style={
                                    styles.required
                                }
                            >
                                *
                            </Text>

                        </View>

                        <TextInput
                            style={styles.input}
                            value={formData.name}
                            onChangeText={(text) =>
                                handleInputChange(
                                    'name',
                                    text
                                )
                            }
                            placeholder="Enter your full name"
                            placeholderTextColor="#BDBDBD"
                        />

                    </View>

                    {/* Email */}
                    <View style={styles.inputGroup}>

                        <View
                            style={
                                styles.labelContainer
                            }
                        >

                            <Ionicons
                                name="mail-outline"
                                size={18}
                                color="#B8892A"
                            />

                            <Text style={styles.label}>
                                Email Address
                            </Text>

                            <Text
                                style={
                                    styles.required
                                }
                            >
                                *
                            </Text>

                        </View>

                        <TextInput
                            style={styles.input}
                            value={formData.email}
                            onChangeText={(text) =>
                                handleInputChange(
                                    'email',
                                    text
                                )
                            }
                            placeholder="Enter your email"
                            placeholderTextColor="#BDBDBD"
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />

                    </View>

                    {/* Birthday */}
                    <View style={styles.inputGroup}>

                        <View
                            style={
                                styles.labelContainer
                            }
                        >

                            <Ionicons
                                name="calendar-outline"
                                size={18}
                                color="#B8892A"
                            />

                            <Text style={styles.label}>
                                Birthday
                            </Text>

                            <Text
                                style={
                                    styles.required
                                }
                            >
                                *
                            </Text>

                        </View>

                        <TextInput
                            style={styles.input}
                            value={formData.birthday}
                            onChangeText={(text) =>
                                handleInputChange(
                                    'birthday',
                                    text
                                )
                            }
                            placeholder="YYYY-MM-DD"
                            placeholderTextColor="#BDBDBD"
                        />

                    </View>

                    {/* 🔥 Loading */}
                    {loading ? (

                        <ActivityIndicator
                            size="large"
                            color="#B8892A"
                        />

                    ) : (

                        <AppButton
                            title="Save Changes"
                            onPress={handleSubmit}
                        />

                    )}

                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default MyProfile;