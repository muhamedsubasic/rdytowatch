import EmptyState from "@/components/EmptyState";
import { FontSize, Spacing } from "@/constants/theme";
import { getMovie } from "@/data/api";
import { useTheme } from "@/hooks/use-theme";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text } from "react-native";

export default function MovieDetailsScreen() {
  const theme = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const movie = getMovie(id);

  if (!movie) {
    return <EmptyState title="Movie not found" message={`There is no movie with id ${id}.`} />;
  }

  return <Text style={[styles.text, { color: theme.text }]}>{movie.title}</Text>;
}

const styles = StyleSheet.create({
  text: {
    fontSize: FontSize.body,
    padding: Spacing.md,
  },
});
