import { FlatList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MovieCard from '@/components/MovieCard';
import SummaryRow from '@/components/SummaryRow';
import { Spacing } from '@/constants/theme';
import { movies } from '@/data/movies';

function Separator() {
  return <View style={styles.separator} />;
}

export default function WatchlistScreen() {
  const insets = useSafeAreaInsets();

  return (
    <FlatList
      data={movies}
      keyExtractor={(movie) => movie.id}
      renderItem={({ item }) => <MovieCard movie={item} />}
      ListHeaderComponent={<SummaryRow movies={movies} />}
      ListHeaderComponentStyle={styles.header}
      ItemSeparatorComponent={Separator}
      contentContainerStyle={{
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
  separator: {
    height: Spacing.md,
  },
});
