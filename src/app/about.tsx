import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { ScrollView, StyleSheet, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function AboutScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      contentContainerStyle={[styles.content, { paddingBottom: Spacing.md + insets.bottom }]}
    >
      <Text style={[styles.title, { color: theme.text }]}>RdyToWatch</Text>
      <Text style={[styles.text, { color: theme.text }]}>
        RdyToWatch keeps the movies you want to watch in one place. Filter your watchlist by genre,
        sort it by newest or longest, and remove the movies you no longer need.
      </Text>
      <Text style={[styles.text, { color: theme.muted }]}>
        Made for the Cross-Platform Development course.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: Spacing.md,
    gap: Spacing.md,
  },
  title: {
    fontSize: FontSize.hero,
    fontWeight: "bold",
  },
  text: {
    fontSize: FontSize.body,
    lineHeight: 24,
  },
});
