import { StyleSheet, Text, View } from 'react-native';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Movie } from '@/types';

type SummaryRowProps = { movies: Movie[] };

export default function SummaryRow({ movies }: SummaryRowProps) {
  const theme = useTheme();
  const boxColors = { backgroundColor: theme.card, borderColor: theme.border };

  const total = movies.length;
  const avgRating =
    total > 0 ? (movies.reduce((sum, movie) => sum + movie.rating, 0) / total).toFixed(1) : '–';

  return (
    <View style={styles.row}>
      <View style={[styles.box, boxColors]}>
        <Text style={[styles.number, { color: theme.text }]}>{total}</Text>
        <Text style={[styles.label, { color: theme.muted }]}>Movies</Text>
      </View>
      <View style={[styles.box, boxColors]}>
        <Text style={[styles.number, { color: theme.text }]}>{avgRating}</Text>
        <Text style={[styles.label, { color: theme.muted }]}>Avg Rating</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  box: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  number: {
    fontSize: FontSize.hero,
    fontWeight: 'bold',
  },
  label: {
    fontSize: FontSize.small,
    textTransform: 'uppercase',
    marginTop: Spacing.xs,
  },
});
