import { StyleSheet, Platform } from "react-native"; // ✅ FIXED

export const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fff" },

    header: {
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
        overflow: "hidden",
    },

    headerImage: {
        width: "100%",
        height: "100%",
    },

    subtitle: {
        fontSize: 22,
        textAlign: "center",
        marginTop: 80,
    },

    card: {
        padding: 20,
    },

    inputRow: {
        flexDirection: "row",
        marginBottom: 15,
    },

    countryCodeBox: {
        flexDirection: "row",
        alignItems: "center",
        padding: 10,
        borderRadius: 10,
        backgroundColor: "#f5f5f5",
        marginRight: 8,
    },

    callingCodeText: {
        fontWeight: "bold",
        marginLeft: 5,
    },

    phoneInput: {
        flex: 1,
        backgroundColor: "#f5f5f5",
        borderRadius: 10,
        padding: 12,
    },

    button: {
        backgroundColor: "#6C5CE7",
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
    },

    buttonText: {
        color: "#fff",
        fontWeight: "bold",
    },

    iconRow: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginTop: 20,
    },

    icon: {
        width: 30,
        height: 30,
    },

    bottomText: {
        textAlign: "center",
        color: "#777",
    },

    lineWithTextContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 15,
    },

    line: {
        flex: 1,
        height: 1,
        backgroundColor: "#ddd",
    },

    lineText: {
        marginHorizontal: 10,
        color: "#999",
    },

    devSkipButton: {
        position: "absolute",
        top: Platform.OS === "ios" ? 50 : 30,
        right: 20,
        backgroundColor: "#00C897",
        padding: 8,
        borderRadius: 20,
    },

    devSkipText: {
        color: "#fff",
        fontWeight: "bold",
    },

    // Add these styles to your existing loginStyles object

    // Container for the bottom section with checkbox
    bottomCheckboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 10,
        paddingHorizontal: 10,
    },

    // Checkbox touchable area
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    // Checkbox style
    checkbox: {
        width: 20,
        height: 20,
        borderWidth: 2,
        borderColor: '#E0E0E0',
        borderRadius: 4,
        marginRight: 10,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },

    // Checkbox checked state
    checkboxChecked: {
        backgroundColor: '#FF6B35', // Adjust to match your app's primary color
        borderColor: '#FF6B35',
    },

    // Checkmark inside checkbox
    checkmark: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: 'bold',
    },

    // Consent text
    consentText: {
        fontSize: 12,
        color: '#666666',
        flex: 1,
        lineHeight: 18,
    },

    // Link text within consent
    linkText: {
        color: '#FF6B35', // Adjust to match your app's primary color
        textDecorationLine: 'underline',
    },

    bottomCard: {
        paddingHorizontal: 20,
        paddingVertical: 15,
        marginTop: 'auto',
        marginBottom: Platform.OS === 'ios' ? 20 : 10,
        padding: 15,
        backgroundColor: "#FAFAFA",
        borderRadius: 12,
    },

});