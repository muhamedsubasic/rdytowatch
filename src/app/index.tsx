import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EmptyState from '@/components/EmptyState';
import MovieCard from '@/components/MovieCard';
import SummaryRow from '@/components/SummaryRow';
import { Spacing } from '@/constants/theme';
import { movies } from '@/data/movies';

function Separator() {
  return <View style={styles.separator} />;
}

export default function WatchlistScreen() {
  const insets = useSafeAreaInsets();

  const { width } = useWindowDimensions();
  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth = (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns;

  return (
    <FlatList
      key={columns}
      numColumns={columns}
      columnWrapperStyle={columns > 1 ? styles.columns : undefined}
      data={movies}
      keyExtractor={(movie) => movie.id}
      renderItem={({ item }) => <MovieCard movie={item} style={{ width: cardWidth }} />}
      ListHeaderComponent={<SummaryRow movies={movies} />}
      ListHeaderComponentStyle={styles.header}
      ItemSeparatorComponent={Separator}
      ListEmptyComponent={
        <EmptyState title="No movies yet" message="Your movies will appear here." />
      }
      contentContainerStyle={{
        flexGrow: 1,
        padding: Spacing.md,
        paddingBottom: Spacing.md + insets.bottom,
      }}
    />
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: Spacing.md,
  },
  columns: {
    gap: Spacing.md,
  },
  separator: {
    height: Spacing.md,
  },
});
