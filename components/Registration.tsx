import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { LinearGradient } from 'expo-linear-gradient';
import { Search, X } from 'lucide-react-native';
import React, { useMemo, useState } from 'react';
import {
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { useUser } from '../context/UserContext';
import academicDataRaw from '../data/academic_data.json';
import { departments } from '../data/mockData';

// Types for our academic data
interface AcademicEntry {
    university: string;
    colleges: string[];
}

const academicData = academicDataRaw as AcademicEntry[];

export const Registration = () => {
    const { register } = useUser();
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const [name, setName] = useState('');
    const [selectedUni, setSelectedUni] = useState('');
    const [selectedCollege, setSelectedCollege] = useState('');
    const [selectedDept, setSelectedDept] = useState('');
    const [yearOfJoin, setYearOfJoin] = useState('');

    const [isUniModalVisible, setIsUniModalVisible] = useState(false);
    const [uniSearch, setUniSearch] = useState('');

    const filteredUnis = useMemo(() => {
        if (!uniSearch) return academicData.slice(0, 50); // Show first 50 by default
        return academicData.filter(u =>
            u.university.toLowerCase().includes(uniSearch.toLowerCase())
        ).slice(0, 50); // Limit results for performance
    }, [uniSearch]);

    const activeColleges = useMemo(() => {
        const uniEntry = academicData.find(u => u.university === selectedUni);
        return uniEntry ? uniEntry.colleges : [];
    }, [selectedUni]);

    const handleRegister = () => {
        if (!name || !selectedUni || !selectedCollege || !selectedDept || !yearOfJoin) {
            alert('Please fill all fields');
            return;
        }
        register({
            name,
            college: selectedCollege,
            university: selectedUni,
            department: selectedDept,
            yearOfJoin
        });
    };

    return (
        <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.background }]}>
            <LinearGradient
                colors={[theme.tint, theme.accent]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.header}
            >
                <Text style={styles.headerTitle}>Welcome to HelpMeStudy</Text>
                <Text style={styles.headerSubtitle}>Set up your profile to get started</Text>
            </LinearGradient>

            <View style={[styles.form, { backgroundColor: theme.surface }]}>
                <Text style={[styles.label, { color: theme.text }]}>Full Name</Text>
                <TextInput
                    style={[styles.input, { color: theme.text, borderColor: theme.border }]}
                    placeholder="Enter your name"
                    placeholderTextColor={theme.secondaryText}
                    value={name}
                    onChangeText={setName}
                />

                <Text style={[styles.label, { color: theme.text }]}>1. University</Text>
                <TouchableOpacity
                    style={[styles.selectorTrigger, { borderColor: theme.border, backgroundColor: theme.background }]}
                    onPress={() => setIsUniModalVisible(true)}
                >
                    <Text style={{ color: selectedUni ? theme.text : theme.secondaryText }}>
                        {selectedUni || "Search & Select University"}
                    </Text>
                    <Search size={18} color={theme.secondaryText} />
                </TouchableOpacity>

                {selectedUni && (
                    <>
                        <Text style={[styles.label, { color: theme.text }]}>2. Select College</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pickerContainer}>
                            {activeColleges.length > 0 ? activeColleges.map((c, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={[
                                        styles.chip,
                                        { borderColor: theme.border },
                                        selectedCollege === c && { backgroundColor: theme.tint, borderColor: theme.tint },
                                    ]}
                                    onPress={() => setSelectedCollege(c)}
                                >
                                    <Text style={[styles.chipText, { color: selectedCollege === c ? '#fff' : theme.text }]}>
                                        {c}
                                    </Text>
                                </TouchableOpacity>
                            )) : (
                                <Text style={{ color: theme.secondaryText, fontSize: 12 }}>
                                    No colleges listed under this university.
                                </Text>
                            )}
                        </ScrollView>
                    </>
                )}

                {selectedCollege && (
                    <>
                        <Text style={[styles.label, { color: theme.text }]}>3. Select Department</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pickerContainer}>
                            {departments.map((d) => (
                                <TouchableOpacity
                                    key={d.id}
                                    style={[
                                        styles.chip,
                                        { borderColor: theme.border },
                                        selectedDept === d.name && { backgroundColor: theme.tint, borderColor: theme.tint },
                                    ]}
                                    onPress={() => setSelectedDept(d.name)}
                                >
                                    <Text style={[styles.chipText, { color: selectedDept === d.name ? '#fff' : theme.text }]}>
                                        {d.name}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </>
                )}

                <Text style={[styles.label, { color: theme.text }]}>Year of Joining</Text>
                <TextInput
                    style={[styles.input, { color: theme.text, borderColor: theme.border }]}
                    placeholder="e.g. 2024"
                    placeholderTextColor={theme.secondaryText}
                    keyboardType="numeric"
                    value={yearOfJoin}
                    onChangeText={setYearOfJoin}
                />

                <TouchableOpacity
                    style={[
                        styles.button,
                        { backgroundColor: theme.tint },
                        (!name || !selectedUni || !selectedCollege || !selectedDept || !yearOfJoin) && { opacity: 0.5 }
                    ]}
                    onPress={handleRegister}
                    disabled={!name || !selectedUni || !selectedCollege || !selectedDept || !yearOfJoin}
                >
                    <Text style={styles.buttonText}>Get Started</Text>
                </TouchableOpacity>
            </View>

            {/* University Search Modal */}
            <Modal visible={isUniModalVisible} animationType="slide">
                <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
                    <View style={styles.modalHeader}>
                        <Text style={[styles.modalTitle, { color: theme.text }]}>Select University</Text>
                        <TouchableOpacity onPress={() => setIsUniModalVisible(false)}>
                            <X size={24} color={theme.text} />
                        </TouchableOpacity>
                    </View>

                    <View style={[styles.searchBar, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                        <Search size={20} color={theme.secondaryText} />
                        <TextInput
                            style={[styles.searchInput, { color: theme.text }]}
                            placeholder="Type university name..."
                            placeholderTextColor={theme.secondaryText}
                            value={uniSearch}
                            onChangeText={setUniSearch}
                            autoFocus
                        />
                    </View>

                    <ScrollView style={{ flex: 1 }}>
                        {filteredUnis.map((u, idx) => (
                            <TouchableOpacity
                                key={idx}
                                style={[styles.uniItem, { borderBottomColor: theme.border }]}
                                onPress={() => {
                                    setSelectedUni(u.university);
                                    setSelectedCollege(''); // Reset college when uni changes
                                    setIsUniModalVisible(false);
                                    setUniSearch('');
                                }}
                            >
                                <Text style={[styles.uniText, { color: theme.text }]}>{u.university}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </SafeAreaView>
            </Modal>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        paddingBottom: 40,
    },
    header: {
        padding: 40,
        paddingTop: 80,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: '#fff',
        marginBottom: 8,
        textAlign: 'center',
    },
    headerSubtitle: {
        fontSize: 18,
        color: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
    },
    form: {
        marginHorizontal: 20,
        marginTop: -30,
        borderRadius: 20,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 8,
        marginTop: 16,
    },
    input: {
        height: 50,
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 16,
    },
    selectorTrigger: {
        height: 50,
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    pickerContainer: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 8,
    },
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        marginBottom: 8,
        marginRight: 8,
    },
    chipText: {
        fontSize: 14,
        fontWeight: '500',
    },
    button: {
        height: 56,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 32,
        shadowColor: '#6366f1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 24,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '800',
    },
    searchBar: {
        margin: 20,
        marginTop: 0,
        height: 50,
        borderRadius: 12,
        borderWidth: 1,
        paddingHorizontal: 15,
        flexDirection: 'row',
        alignItems: 'center',
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
    },
    uniItem: {
        padding: 20,
        borderBottomWidth: StyleSheet.hairlineWidth,
    },
    uniText: {
        fontSize: 16,
        fontWeight: '500',
    }
});
