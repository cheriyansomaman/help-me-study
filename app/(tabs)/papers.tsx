import { UploadResourceModal } from '@/components/UploadResourceModal';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { useUser } from '@/context/UserContext';
import { questionPapers as initialPapersData } from '@/data/mockData';
import { Download, FileText, Filter, Plus, Search } from 'lucide-react-native';
import React, { useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function PapersScreen() {
    const { user } = useUser();
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const [papersList, setPapersList] = useState(initialPapersData);
    const [search, setSearch] = useState('');
    const [isModalVisible, setIsModalVisible] = useState(false);

    if (!user) return null;

    const filteredPapers = papersList.filter((p) =>
        p.subject.toLowerCase().includes(search.toLowerCase())
    );

    const handleUpload = (data: any) => {
        const newItem = {
            id: Math.random().toString(36).substr(2, 9),
            universityId: '1',
            departmentId: 'd1',
            semester: data.semester,
            subject: data.subject,
            year: data.year,
            pdfUrl: data.fileUri,
        };
        setPapersList([newItem, ...papersList]);
        alert('Question paper uploaded successfully!');
    };

    const renderItem = ({ item }: { item: typeof initialPapersData[0] }) => (
        <TouchableOpacity style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <View style={[styles.iconContainer, { backgroundColor: theme.tint + '15' }]}>
                <FileText size={24} color={theme.tint} />
            </View>
            <View style={styles.cardContent}>
                <Text style={[styles.subjectName, { color: theme.text }]}>{item.subject}</Text>
                <Text style={[styles.paperInfo, { color: theme.secondaryText }]}>
                    Year: {item.year} • Sem: {item.semester}
                </Text>
            </View>
            <TouchableOpacity style={[styles.downloadBtn, { backgroundColor: theme.tint }]}>
                <Download size={18} color="#fff" />
            </TouchableOpacity>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={styles.header}>
                <View style={styles.titleRow}>
                    <Text style={[styles.title, { color: theme.text }]}>Question Papers</Text>
                    <TouchableOpacity
                        style={[styles.uploadBtn, { backgroundColor: theme.tint }]}
                        onPress={() => setIsModalVisible(true)}
                    >
                        <Plus size={24} color="#fff" />
                    </TouchableOpacity>
                </View>

                <View style={[styles.searchContainer, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                    <Search size={20} color={theme.secondaryText} />
                    <TextInput
                        style={[styles.searchInput, { color: theme.text }]}
                        placeholder="Search subjects..."
                        placeholderTextColor={theme.secondaryText}
                        value={search}
                        onChangeText={setSearch}
                    />
                    <TouchableOpacity>
                        <Filter size={20} color={theme.tint} />
                    </TouchableOpacity>
                </View>
            </View>

            <FlatList
                data={filteredPapers}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContainer}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={{ color: theme.secondaryText }}>No question papers found.</Text>
                    </View>
                }
            />

            <UploadResourceModal
                isVisible={isModalVisible}
                onClose={() => setIsModalVisible(false)}
                type="paper"
                onUpload={handleUpload}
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
    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
    },
    uploadBtn: {
        width: 44,
        height: 44,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 4,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        height: 50,
        borderRadius: 12,
        borderWidth: 1,
    },
    searchInput: {
        flex: 1,
        marginLeft: 8,
        fontSize: 16,
    },
    listContainer: {
        padding: 20,
        paddingTop: 0,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        marginBottom: 12,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    cardContent: {
        flex: 1,
    },
    subjectName: {
        fontSize: 16,
        fontWeight: '700',
    },
    paperInfo: {
        fontSize: 13,
        marginTop: 4,
    },
    downloadBtn: {
        width: 36,
        height: 36,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 40,
    },
});
