import { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { FilterInput } from '@/components/FilterInput';
import { PlatformPicker } from '@/components/PlatformPicker';
import { discoverMovies, randomPick } from '@/lib/tmdb';
import { getLastFilters, getRecentMovieIds, saveLastFilters, saveRecentMovieId } from '@/lib/storage';
import { FilterState } from '@/types/movie';

export default function HomeScreen() {
  const [genre, setGenre] = useState('');
  const [actor, setActor] = useState('');
  const [director, setDirector] = useState('');
  const [customCategory, setCustomCategory] = useState('');
  const [yearFrom, setYearFrom] = useState('');
  const [yearTo, setYearTo] = useState('');
  const [minVoteAverage, setMinVoteAverage] = useState('');
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getLastFilters().then((saved) => {
      if (!saved) return;
      setGenre(saved.genre ?? '');
      setActor(saved.actor ?? '');
      setDirector(saved.director ?? '');
      setCustomCategory(saved.customCategory ?? '');
      setYearFrom(saved.yearFrom ? String(saved.yearFrom) : '');
      setYearTo(saved.yearTo ? String(saved.yearTo) : '');
      setMinVoteAverage(saved.minVoteAverage ? String(saved.minVoteAverage) : '');
      setPlatforms(saved.platforms ?? []);
    });
  }, []);

  const onRandomize = async () => {
    try {
      setLoading(true);
      const filters: FilterState = {
        genre: genre || undefined,
        actor: actor || undefined,
        director: director || undefined,
        customCategory: customCategory || undefined,
        yearFrom: yearFrom ? Number(yearFrom) : undefined,
        yearTo: yearTo ? Number(yearTo) : undefined,
        minVoteAverage: minVoteAverage ? Number(minVoteAverage) : undefined,
        platforms,
      };

      const [movies, recentIds] = await Promise.all([
        discoverMovies(filters),
        getRecentMovieIds(),
      ]);

      const picked = randomPick(movies, recentIds, (movie) => movie.id);

      if (!picked) {
        Alert.alert('No match found', 'Try loosening your filters or switching platforms.');
        return;
      }

      await Promise.all([saveLastFilters(filters), saveRecentMovieId(picked.id)]);
      router.push({ pathname: '/movie/[id]', params: { id: String(picked.id) } });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      Alert.alert('Could not fetch movies', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 18 }}>
      <Text style={{ color: '#fff', fontSize: 28, fontWeight: '800', marginBottom: 6 }}>Pick something to watch</Text>
      <Text style={{ color: '#9ca3af', marginBottom: 18 }}>Filter by actor, director, year, rating, and the platforms you actually have.</Text>

      <FilterInput label="Genre" value={genre} onChangeText={setGenre} placeholder="Thriller, comedy, horror..." />
      <FilterInput label="Actor" value={actor} onChangeText={setActor} placeholder="Zendaya" />
      <FilterInput label="Director" value={director} onChangeText={setDirector} placeholder="Christopher Nolan" />
      <FilterInput label="Custom category" value={customCategory} onChangeText={setCustomCategory} placeholder="Movie night, date night, classics..." />
      <FilterInput label="Year from" value={yearFrom} onChangeText={setYearFrom} placeholder="2000" />
      <FilterInput label="Year to" value={yearTo} onChangeText={setYearTo} placeholder="2026" />
      <FilterInput label="Minimum rating" value={minVoteAverage} onChangeText={setMinVoteAverage} placeholder="7" />
      <PlatformPicker value={platforms} onChange={setPlatforms} />

      <Pressable
        onPress={onRandomize}
        disabled={loading}
        style={{
          backgroundColor: loading ? '#374151' : '#22c55e',
          paddingVertical: 16,
          borderRadius: 14,
          alignItems: 'center',
          marginTop: 12,
        }}
      >
        <Text style={{ color: '#03120a', fontWeight: '800', fontSize: 16 }}>{loading ? 'Picking...' : 'Random Pick'}</Text>
      </Pressable>
    </ScrollView>
  );
}
