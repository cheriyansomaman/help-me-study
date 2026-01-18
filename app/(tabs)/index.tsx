import { Registration } from '@/components/Registration';
import { UploadResourceModal } from '@/components/UploadResourceModal';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { useUser } from '@/context/UserContext';
import { syllabusData as initialSyllabusData } from '@/data/mockData';
import { Book, ChevronRight, Plus } from 'lucide-react-native';
import React, { useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SyllabusScreen() {
  const { user, loading } = useUser();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const [syllabusList, setSyllabusList] = useState(initialSyllabusData);
  const [isModalVisible, setIsModalVisible] = useState(false);

  if (loading) return null;

  if (!user) {
    return <Registration />;
  }

  // Filter syllabus based on user's university and department
  const filteredSyllabus = syllabusList.filter(
    (s) => s.universityId === '1' // In real app, match with user.university ID
  );

  const handleUpload = (data: any) => {
    const newItem = {
      id: Math.random().toString(36).substr(2, 9),
      universityId: '1',
      departmentId: 'd1',
      semester: data.semester,
      subject: data.subject,
      description: data.description || 'Uploaded by student',
      pdfUrl: data.fileUri,
    };
    setSyllabusList([newItem, ...syllabusList]);
    alert('Syllabus uploaded successfully!');
  };

  const renderItem = ({ item }: { item: typeof initialSyllabusData[0] }) => (
    <TouchableOpacity style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={[styles.iconContainer, { backgroundColor: theme.tint + '20' }]}>
        <Book size={24} color={theme.tint} />
      </View>
      <View style={styles.cardContent}>
        <Text style={[styles.subjectName, { color: theme.text }]}>{item.subject}</Text>
        <Text style={[styles.semester, { color: theme.secondaryText }]}>Semester {item.semester}</Text>
        <Text style={[styles.description, { color: theme.secondaryText }]} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
      <ChevronRight size={20} color={theme.secondaryText} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: theme.text }]}>My Syllabus</Text>
          <Text style={[styles.subtitle, { color: theme.secondaryText }]}>
            {user.department} • {user.university}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.uploadBtn, { backgroundColor: theme.tint }]}
          onPress={() => setIsModalVisible(true)}
        >
          <Plus size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredSyllabus}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={{ color: theme.secondaryText }}>No syllabus found for your department.</Text>
          </View>
        }
      />

      <UploadResourceModal
        isVisible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        type="syllabus"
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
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
  semester: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 2,
  },
  description: {
    fontSize: 13,
    marginTop: 4,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 40,
  },
});
