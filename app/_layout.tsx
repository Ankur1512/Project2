import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { useFonts } from 'expo-font';
import {
  Poppins_600SemiBold,
  Poppins_700Bold,
} from '@expo-google-fonts/poppins';
import {
  Inter_400Regular,
  Inter_500Medium,
} from '@expo-google-fonts/inter';

import { View, ActivityIndicator } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './store';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const [fontsLoaded] = useFonts({
    Poppins_600SemiBold,
    Poppins_700Bold,
    Inter_400Regular,
    Inter_500Medium,
  });

  // Wait for fonts
  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <Provider store={store}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack screenOptions={{ headerShown: false }}>
          {/* 🔥 Main App Tabs */}
          <Stack.Screen name="(tabs)" />
          {/* 🔹 Other Screens Outside Tabs */}
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="OtpVerificationScreen" />
          <Stack.Screen name="myProfile" />
          <Stack.Screen name="aboutApp" />
          <Stack.Screen name="membershipPlan" />
          <Stack.Screen name="privacyPolicy" />
          <Stack.Screen name="termsAndConditions" />
          <Stack.Screen name="reportIssue" />
          <Stack.Screen name="manageAddress" />
          <Stack.Screen name="raiseTicket" />
          <Stack.Screen name="bookedServices" />
          <Stack.Screen name="serviceLocationSelection" />
          <Stack.Screen name="servicePayment" />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </Provider>
  );
}