import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { getMovieDetails, getWatchProviders, posterUrl } from '@/lib/tmdb';
import { MovieDetails } from '@/types/movie';

export default function MovieDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [providers, setProviders] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!id) return;
    try {
      setLoading(true);
      setError(null);
      const movieId = Number(id);
      const [details, watchProviders] = await Promise.all([
        getMovieDetails(movieId),
        getWatchProviders(movieId),
      ]);
      setMovie(details);
      setProviders(watchProviders);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) {
    return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><ActivityIndicator size="large" /></View>;
  }

  if (error || !movie) {
    return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}><Text style={{ color: '#fff' }}>{error ?? 'Movie not found'}</Text></View>;
  }

  const director = movie.credits?.crew.find((person) => person.job === 'Director')?.name;

  return (
    <ScrollView contentContainerStyle={{ padding: 18 }}>
      {posterUrl(movie.poster_path) ? (
        <Image source={{ uri: posterUrl(movie.poster_path)! }} style={{ width: '100%', height: 500, borderRadius: 18, marginBottom: 16 }} resizeMode="cover" />
      ) : null}

      <Text style={{ color: '#fff', fontSize: 30, fontWeight: '800' }}>{movie.title}</Text>
      <Text style={{ color: '#9ca3af', marginTop: 4 }}>
        {movie.release_date?.slice(0, 4)} • {movie.runtime} min • ⭐ {movie.vote_average.toFixed(1)}
      </Text>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
        {movie.genres.map((genre) => (
          <View key={genre.id} style={{ backgroundColor: '#111827', borderColor: '#374151', borderWidth: 1, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 }}>
            <Text style={{ color: '#e5e7eb' }}>{genre.name}</Text>
          </View>
        ))}
      </View>

      <Text style={{ color: '#fff', marginTop: 18, fontSize: 18, fontWeight: '700' }}>Overview</Text>
      <Text style={{ color: '#d1d5db', marginTop: 8, lineHeight: 22 }}>{movie.overview}</Text>

      <Text style={{ color: '#fff', marginTop: 18, fontSize: 18, fontWeight: '700' }}>Director</Text>
      <Text style={{ color: '#d1d5db', marginTop: 8 }}>{director ?? 'Unknown'}</Text>

      <Text style={{ color: '#fff', marginTop: 18, fontSize: 18, fontWeight: '700' }}>Top cast</Text>
      <Text style={{ color: '#d1d5db', marginTop: 8 }}>
        {movie.credits?.cast.slice(0, 5).map((person) => person.name).join(', ') || 'Unknown'}
      </Text>

      <Text style={{ color: '#fff', marginTop: 18, fontSize: 18, fontWeight: '700' }}>Streaming on</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
        {providers.length ? providers.map((provider) => (
          <View key={provider} style={{ backgroundColor: '#14532d', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 }}>
            <Text style={{ color: '#dcfce7' }}>{provider}</Text>
          </View>
        )) : <Text style={{ color: '#d1d5db' }}>No US subscription providers found.</Text>}
      </View>

      <Pressable onPress={() => router.back()} style={{ marginTop: 24, backgroundColor: '#111827', paddingVertical: 15, borderRadius: 14, alignItems: 'center' }}>
        <Text style={{ color: '#fff', fontWeight: '700' }}>Back to filters</Text>
      </Pressable>
    </ScrollView>
  );
}
