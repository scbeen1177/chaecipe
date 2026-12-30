import { useLocalSearchParams } from 'expo-router';
import { EmptyScreen } from '@/components/EmptyScreen';

export default function RecipesScreen() {
  const { category } = useLocalSearchParams<{category?:string}>();
  return <EmptyScreen title={category ? category + ' 레시피' : '전체 레시피'} description="아직 저장한 레시피가 없어요." />;
}
