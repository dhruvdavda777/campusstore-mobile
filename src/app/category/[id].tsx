import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories } from '@/data/categories';
import EmptyState from '@/components/EmptyState';
import { colors } from '@/constants/theme';
export default function CategoryScreen() {
 const { id } = useLocalSearchParams<{ id: string }>();
 const category = categories.find(item => item.id === id);
 return <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}><Stack.Screen options={{ title: category?.name ?? 'Category' }} />
 {category ? <View style={styles.header}><Text style={styles.eyebrow}>THE CAMPUS COLLECTION</Text><Text style={styles.title}>{category.name}</Text><Text style={styles.copy}>Products coming next. A few everyday favourites are on their way.</Text></View> : <EmptyState title="Category not found" message="That campus collection does not exist. Head home to find your essentials." />}
 </SafeAreaView>;
}
const styles = StyleSheet.create({screen:{flex:1,backgroundColor:colors.background},header:{padding:22},eyebrow:{fontSize:10,letterSpacing:1.5,fontWeight:'700',color:colors.green},title:{fontSize:30,fontWeight:'800',letterSpacing:-0.8,color:colors.ink,marginTop:12},copy:{fontSize:14,lineHeight:22,color:colors.muted,marginTop:10}});
