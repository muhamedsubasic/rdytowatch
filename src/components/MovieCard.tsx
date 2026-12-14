import { View, Text, Image, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '../hooks/use-theme';
import { Spacing, FontSize, Radius } from '../constants/theme';

type MovieCardProps = {
  title: string;
  rating: string;
  imageUrl: string;
  style?: StyleProp<ViewStyle>; 
};

export default function MovieCard({ title, rating, imageUrl, style }: MovieCardProps) {
  const theme = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }, style]}>
      
      {/* Wrapper for the image and badge to keep them together */}
      <View>
        <Image source={{ uri: imageUrl }} style={styles.image} />
        <Text style={[styles.badge, { backgroundColor: theme.primary, color: theme.onPrimary }]}>
          ⭐ {rating}
        </Text>
      </View>

      <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    aspectRatio: 16 / 9,
  },
  badge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.pill,
    fontSize: FontSize.small,
    fontWeight: 'bold',
  },
  title: {
    fontSize: FontSize.body,
    fontWeight: '600',
    padding: Spacing.md,
  },
});