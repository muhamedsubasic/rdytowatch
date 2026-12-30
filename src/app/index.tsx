import EmptyState from "@/components/EmptyState";
import ErrorState from "@/components/ErrorState";
import FilterChip from "@/components/FilterChip";
import MovieCard from "@/components/MovieCard";
import SummaryRow from "@/components/SummaryRow";
import { Spacing } from "@/constants/theme";
import { fetchMovies } from "@/data/api";
import { useTheme } from "@/hooks/use-theme";
import type { Genre, Movie } from "@/types";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Status = "loading" | "error" | "ready";
type Filter = "All" | Genre;
type Sort = "Newest" | "Longest";

const FILTERS: Filter[] = ["All", "Action", "Sci-Fi", "Drama", "Comedy"];
const SORTS: Sort[] = ["Newest", "Longest"];

const compareBy: Record<Sort, (a: Movie, b: Movie) => number> = {
  Newest: (a, b) => b.releaseDate.localeCompare(a.releaseDate),
  Longest: (a, b) => b.durationMin - a.durationMin,
};

function Separator() {
  return <View style={styles.separator} />;
}

export default function WatchlistScreen() {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { width } = useWindowDimensions();
  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const cardWidth = (width - 2 * Spacing.md - (columns - 1) * Spacing.md) / columns;

  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  const [attempt, setAttempt] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<Filter>("All");
  const [sort, setSort] = useState<Sort | null>(null);

  const visible = filter === "All" ? movies : movies.filter((movie) => movie.genre === filter);
  const sorted = sort ? [...visible].sort(compareBy[sort]) : visible;

  useEffect(() => {
    let ignore = false;
    fetchMovies()
      .then((data) => {
        if (ignore) return;
        setMovies(data);
        setStatus("ready");
      })
      .catch(() => {
        if (!ignore) setStatus("error");
      });
    return () => {
      ignore = true;
    };
  }, [attempt]);

  function retry() {
    setStatus("loading");
    setAttempt((a) => a + 1);
  }

  async function refresh() {
    setRefreshing(true);
    try {
      setMovies(await fetchMovies());
    } catch {
    } finally {
      setRefreshing(false);
    }
  }

  function confirmDelete(movie: Movie) {
    Alert.alert("Delete movie?", `"${movie.title}" will be removed.`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => setMovies((list) => list.filter((m) => m.id !== movie.id)),
      },
    ]);
  }

  if (status === "loading") {
    return <ActivityIndicator size="large" color={theme.primary} style={styles.loading} />;
  }
  if (status === "error") {
    return <ErrorState message="Could not load movies" onRetry={retry} />;
  }

  return (
    <FlatList
      key={columns}
      numColumns={columns}
      columnWrapperStyle={columns > 1 ? styles.columns : undefined}
      data={sorted}
      keyExtractor={(movie) => movie.id}
      renderItem={({ item }) => (
        <MovieCard
          movie={item}
          onPress={() => router.push(`/movie/${item.id}`)}
          onLongPress={() => confirmDelete(item)}
          style={{ width: cardWidth }}
        />
      )}
      refreshing={refreshing}
      onRefresh={refresh}
      ListHeaderComponent={
        <>
          <SummaryRow movies={movies} />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chips}
          >
            {FILTERS.map((option) => (
              <FilterChip
                key={option}
                label={option}
                selected={option === filter}
                onPress={() => setFilter(option)}
              />
            ))}
          </ScrollView>
          <View style={styles.sortRow}>
            <Text style={{ color: theme.muted }}>Sort by</Text>
            {SORTS.map((option) => (
              <FilterChip
                key={option}
                label={option}
                selected={option === sort}
                onPress={() => setSort(option === sort ? null : option)}
              />
            ))}
          </View>
        </>
      }
      ListHeaderComponentStyle={styles.header}
      ItemSeparatorComponent={Separator}
      ListEmptyComponent={
        filter === "All" ? (
          <EmptyState title="No movies yet" message="Your movies will appear here." />
        ) : (
          <EmptyState
            title={`No ${filter.toLowerCase()} movies`}
            message="Choose another genre."
          />
        )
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
  loading: {
    flex: 1,
  },
  header: {
    marginBottom: Spacing.md,
    gap: Spacing.md,
  },
  chips: {
    gap: Spacing.sm,
  },
  sortRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  columns: {
    gap: Spacing.md,
  },
  separator: {
    height: Spacing.md,
  },
});
