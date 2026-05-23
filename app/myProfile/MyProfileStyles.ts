import { C } from '@/constants/Colors';
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: C.bg,
    },
    container: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingBottom: 30,
    },
    header: {
        paddingTop: 12,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
        marginBottom: 24,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    profilePicContainer: {
        alignItems: 'center',
        marginBottom: 32,
        marginTop: 10
    },
    avatarWrapper: {
        position: 'relative',
        marginBottom: 12,
    },
    profilePic: {
        width: 80,
        height: 80,
        borderRadius: 60,
        borderWidth: 3,
        borderColor: '#B8892A',
    },
    profilePicPlaceholder: {
        width: 80,
        height: 80,
        borderRadius: 60,
        backgroundColor: '#F8F6F2',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#B8892A',
        borderStyle: 'dashed',
    },
    cameraButton: {
        position: 'absolute',
        bottom: 0,
        right: -6,
        backgroundColor: '#B8892A',
        width: 28,
        height: 28,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    changePhotoText: {
        color: '#B8892A',
        fontSize: 14,
        fontWeight: '500',
    },
    form: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    inputGroup: {
        marginBottom: 20,
    },
    labelContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        gap: 6,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: '#1A1A1A',
    },
    required: {
        color: '#B8892A',
        fontSize: 14,
        fontWeight: '600',
    },
    input: {
        borderWidth: 1,
        borderColor: '#E8E8E8',
        borderRadius: 12,
        padding: 14,
        fontSize: 15,
        backgroundColor: '#FAFAFA',
        color: '#1A1A1A',
    },
    submitButton: {
        backgroundColor: '#B8892A',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
    },
    submitButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
});