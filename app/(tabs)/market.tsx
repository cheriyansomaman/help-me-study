import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { useUser } from '@/context/UserContext';
import { mockBooks } from '@/data/mockData';
import { MapPin, Plus, Tag } from 'lucide-react-native';
import React from 'react';
import { Dimensions, FlatList, Image, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 60) / 2;

export default function MarketScreen() {
    const { user } = useUser();
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    if (!user) return null;

    // Filter books to ONLY show those from the same college
    const filteredBooks = mockBooks.filter((book) => book.sellerCollege === user.college);

    const renderItem = ({ item }: { item: typeof mockBooks[0] }) => (
        <TouchableOpacity style={[styles.bookCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <Image source={{ uri: item.image }} style={styles.bookImage} resizeMode="cover" />
            <View style={styles.bookInfo}>
                <Text style={[styles.bookTitle, { color: theme.text }]} numberOfLines={2}>
                    {item.title}
                </Text>
                <Text style={[styles.bookAuthor, { color: theme.secondaryText }]} numberOfLines={1}>
                    {item.author}
                </Text>
                <View style={styles.priceContainer}>
                    <Tag size={14} color={theme.accent} />
                    <Text style={[styles.price, { color: theme.accent }]}>₹{item.price}</Text>
                </View>
                <View style={styles.sellerContainer}>
                    <Text style={[styles.sellerName, { color: theme.secondaryText }]}>By {item.sellerName}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={styles.header}>
                <View>
                    <Text style={[styles.title, { color: theme.text }]}>Marketplace</Text>
                    <View style={styles.collegeBadge}>
                        <MapPin size={12} color={theme.tint} />
                        <Text style={[styles.collegeText, { color: theme.tint }]}>{user.college}</Text>
                    </View>
                </View>
                <TouchableOpacity style={[styles.addBtn, { backgroundColor: theme.tint }]}>
                    <Plus size={24} color="#fff" />
                </TouchableOpacity>
            </View>

            <FlatList
                data={filteredBooks}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                numColumns={2}
                contentContainerStyle={styles.listContainer}
                columnWrapperStyle={styles.columnWrapper}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={{ color: theme.secondaryText, textAlign: 'center' }}>
                            No books listed in your college yet.{"\n"}Be the first to sell one!
                        </Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
    },
    collegeBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        gap: 4,
    },
    collegeText: {
        fontSize: 12,
        fontWeight: '600',
    },
    addBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#6366f1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 4,
    },
    listContainer: {
        padding: 20,
        paddingTop: 0,
    },
    columnWrapper: {
        justifyContent: 'space-between',
    },
    bookCard: {
        width: COLUMN_WIDTH,
        borderRadius: 16,
        borderWidth: 1,
        marginBottom: 20,
        overflow: 'hidden',
    },
    bookImage: {
        width: '100%',
        height: 180,
    },
    bookInfo: {
        padding: 12,
    },
    bookTitle: {
        fontSize: 14,
        fontWeight: '700',
        height: 40,
    },
    bookAuthor: {
        fontSize: 12,
        marginTop: 2,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        gap: 4,
    },
    price: {
        fontSize: 16,
        fontWeight: '800',
    },
    sellerContainer: {
        marginTop: 8,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#e5e7eb',
        paddingTop: 8,
    },
    sellerName: {
        fontSize: 11,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 60,
    },
});
