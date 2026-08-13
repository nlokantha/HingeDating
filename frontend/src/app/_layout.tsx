import { AppThemeProvider } from "@/theme/theme-provider";
import { Stack, ThemeProvider } from "expo-router";
import { useFonts } from "expo-font";

export default function RootLayout() {
   const [loaded] = useFonts({
    "SFRounded-Regular": require("../../assets/fonts/sf-rounded/regular.otf"),
    "SFRounded-Medium": require("../../assets/fonts/sf-rounded/medium.otf"),
    "SFRounded-Bold": require("../../assets/fonts/sf-rounded/bold.otf"),
  });
  return (
    <AppThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </AppThemeProvider>
  );
}
