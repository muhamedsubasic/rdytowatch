import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Movie } from '@/types';

type MovieCardProps = {
  movie: Movie;
  onPress?: () => void;
  onLongPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export default function MovieCard({ movie, onPress, onLongPress, style }: MovieCardProps) {
  const theme = useTheme();
  const filledStars = Math.round(movie.rating);

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityLabel={`${movie.title}, ${movie.genre}, ${movie.releaseDate.slice(0, 4)}, ${movie.durationMin} minutes, rated ${movie.rating.toFixed(1)} out of 5`}
      accessibilityHint="Opens the movie. Long press to delete."
      android_ripple={{ color: theme.border }}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border, opacity: pressed ? 0.8 : 1 },
        style,
      ]}
    >
      <Image
        source={movie.imageUrl}
        style={[styles.image, { backgroundColor: theme.border }]}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.info}>
        <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>
          {movie.title}
        </Text>
        <Text style={[styles.details, { color: theme.muted }]} numberOfLines={1}>
          {movie.genre} · {movie.releaseDate.slice(0, 4)} · {movie.durationMin} min
        </Text>
        <View style={styles.ratingRow}>
          <Text style={[styles.stars, { color: theme.primary }]}>
            {'★'.repeat(filledStars) + '☆'.repeat(5 - filledStars)}
          </Text>
          <Text style={[styles.details, { color: theme.muted }]}>{movie.rating.toFixed(1)}/5</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.sm,
    borderWidth: 1,
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  image: {
    width: 96,
    height: 96,
    borderRadius: Radius.sm,
  },
  info: {
    flex: 1,
    gap: Spacing.xs,
  },
  title: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
  details: {
    fontSize: FontSize.small,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  stars: {
    fontSize: FontSize.body,
    letterSpacing: 2,
  },
});
