import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';
import EmptyState from '@/components/EmptyState';
import ProductCard from '@/components/ProductCard';
import { colors } from '@/constants/theme';
export default function CategoryScreen() {
 const { id } = useLocalSearchParams<{ id: string }>();
 const category = categories.find(item => item.id === id);
 const categoryProducts = products.filter(product => product.categoryId === id);
 const handleAdd = (product: Product) => Alert.alert(product.name, `Cart is coming soon! ${product.name} is a campus favourite.`);
 return <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}><Stack.Screen options={{ title: category?.name ?? 'Category' }} />
 {category ? <ScrollView contentContainerStyle={styles.content}><View style={styles.header}><Text style={styles.eyebrow}>THE CAMPUS COLLECTION</Text><Text style={styles.title}>{category.name}</Text><Text style={styles.copy}>{categoryProducts.length} everyday essentials</Text></View><View style={styles.grid}>{categoryProducts.map(product => <View key={product.id} style={styles.item}><ProductCard product={product} onAdd={handleAdd} /></View>)}</View></ScrollView> : <EmptyState title="Category not found" message="That campus collection does not exist. Head home to find your essentials." />}
 </SafeAreaView>;
}
const styles = StyleSheet.create({screen:{flex:1,backgroundColor:colors.background},content:{padding:22,maxWidth:640,width:'100%',alignSelf:'center'},header:{marginBottom:22},eyebrow:{fontSize:10,letterSpacing:1.5,fontWeight:'700',color:colors.green},title:{fontSize:30,fontWeight:'800',letterSpacing:-0.8,color:colors.ink,marginTop:12},copy:{fontSize:14,lineHeight:22,color:colors.muted,marginTop:10},grid:{flexDirection:'row',flexWrap:'wrap',gap:14},item:{width:'47%'}});
