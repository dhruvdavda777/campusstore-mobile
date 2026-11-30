import { Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import EmptyState from "@/components/EmptyState";
import { colors } from "@/constants/theme";
export default function NotFound() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <Stack.Screen options={{ title: "Page not found" }} />
      <EmptyState
        title="This path is off campus"
        message="Return to the categories to find your way."
      />
    </SafeAreaView>
  );
}
