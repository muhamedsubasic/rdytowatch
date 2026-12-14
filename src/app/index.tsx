import { View, Text, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../hooks/use-theme';
import { Spacing, FontSize, Radius } from '../constants/theme';
import MovieCard from '../components/MovieCard';
import { DUMMY_MOVIES } from '../data/movies';

export default function WatchlistScreen() {
  const theme = useTheme();
  
  const insets = useSafeAreaInsets(); 
  
  const { width } = useWindowDimensions();
  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth = (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns;

  const totalMovies = DUMMY_MOVIES.length;
  const avgRating = (
    DUMMY_MOVIES.reduce((sum, movie) => sum + parseFloat(movie.rating), 0) / totalMovies
  ).toFixed(1);

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <ScrollView
        contentContainerStyle={{
          padding: Spacing.md,
          paddingBottom: Spacing.md + insets.bottom,
        }}
      >
        <View style={styles.summaryRow}>
          <View style={[styles.summaryBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.summaryNumber, { color: theme.text }]}>{totalMovies}</Text>
            <Text style={[styles.summaryLabel, { color: theme.muted }]}>Movies</Text>
          </View>
          <View style={[styles.summaryBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.summaryNumber, { color: theme.text }]}>{avgRating}</Text>
            <Text style={[styles.summaryLabel, { color: theme.muted }]}>Avg Rating</Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md }}>
          {DUMMY_MOVIES.map((movie) => (
            <MovieCard 
              key={movie.id} 
              title={movie.title}
              rating={movie.rating}
              imageUrl={movie.imageUrl}
              style={{ width: cardWidth }}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  summaryRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  summaryBox: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  summaryNumber: {
    fontSize: FontSize.hero,
    fontWeight: 'bold',
  },
  summaryLabel: {
    fontSize: FontSize.small,
    textTransform: 'uppercase',
    marginTop: Spacing.xs,
  },
});