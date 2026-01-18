import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import * as DocumentPicker from 'expo-document-picker';
import { CheckCircle2, Upload, X } from 'lucide-react-native';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface UploadResourceModalProps {
    isVisible: boolean;
    onClose: () => void;
    type: 'syllabus' | 'paper';
    onUpload: (data: any) => void;
}

export const UploadResourceModal: React.FC<UploadResourceModalProps> = ({
    isVisible,
    onClose,
    type,
    onUpload,
}) => {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const [subject, setSubject] = useState('');
    const [semester, setSemester] = useState('');
    const [year, setYear] = useState('');
    const [description, setDescription] = useState('');
    const [selectedFile, setSelectedFile] = useState<any>(null);

    const handlePickDocument = async () => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type: 'application/pdf',
                copyToCacheDirectory: true,
            });

            if (!result.canceled) {
                setSelectedFile(result.assets[0]);
            }
        } catch (err) {
            console.error('Error picking document:', err);
        }
    };

    const handleSubmit = () => {
        if (!subject || !semester || (type === 'paper' && !year) || !selectedFile) {
            alert('Please fill all required fields and select a file.');
            return;
        }

        const payload = {
            subject,
            semester: parseInt(semester),
            year: type === 'paper' ? parseInt(year) : undefined,
            description,
            fileName: selectedFile.name,
            fileUri: selectedFile.uri,
            type,
        };

        onUpload(payload);
        resetForm();
        onClose();
    };

    const resetForm = () => {
        setSubject('');
        setSemester('');
        setYear('');
        setDescription('');
        setSelectedFile(null);
    };

    return (
        <Modal visible={isVisible} animationType="slide" transparent={true} onRequestClose={onClose}>
            <View style={styles.modalOverlay}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.keyboardView}
                >
                    <View style={[styles.modalContent, { backgroundColor: theme.surface }]}>
                        <View style={styles.modalHeader}>
                            <Text style={[styles.modalTitle, { color: theme.text }]}>
                                Upload {type === 'syllabus' ? 'Syllabus' : 'Question Paper'}
                            </Text>
                            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                                <X size={24} color={theme.text} />
                            </TouchableOpacity>
                        </View>

                        <ScrollView contentContainerStyle={styles.formContainer} showsVerticalScrollIndicator={false}>
                            <Text style={[styles.label, { color: theme.text }]}>Subject Name *</Text>
                            <TextInput
                                style={[styles.input, { color: theme.text, borderColor: theme.border }]}
                                placeholder="e.g. Data Structures"
                                placeholderTextColor={theme.secondaryText}
                                value={subject}
                                onChangeText={setSubject}
                            />

                            <View style={styles.row}>
                                <View style={styles.flex1}>
                                    <Text style={[styles.label, { color: theme.text }]}>Semester *</Text>
                                    <TextInput
                                        style={[styles.input, { color: theme.text, borderColor: theme.border }]}
                                        placeholder="e.g. 3"
                                        placeholderTextColor={theme.secondaryText}
                                        keyboardType="numeric"
                                        value={semester}
                                        onChangeText={setSemester}
                                    />
                                </View>
                                {type === 'paper' && (
                                    <View style={[styles.flex1, { marginLeft: 16 }]}>
                                        <Text style={[styles.label, { color: theme.text }]}>Exam Year *</Text>
                                        <TextInput
                                            style={[styles.input, { color: theme.text, borderColor: theme.border }]}
                                            placeholder="e.g. 2023"
                                            placeholderTextColor={theme.secondaryText}
                                            keyboardType="numeric"
                                            value={year}
                                            onChangeText={setYear}
                                        />
                                    </View>
                                )}
                            </View>

                            {type === 'syllabus' && (
                                <>
                                    <Text style={[styles.label, { color: theme.text }]}>Short Description</Text>
                                    <TextInput
                                        style={[
                                            styles.input,
                                            styles.textArea,
                                            { color: theme.text, borderColor: theme.border },
                                        ]}
                                        placeholder="Briefly describe the syllabus topics"
                                        placeholderTextColor={theme.secondaryText}
                                        multiline
                                        numberOfLines={3}
                                        value={description}
                                        onChangeText={setDescription}
                                    />
                                </>
                            )}

                            <Text style={[styles.label, { color: theme.text }]}>PDF Document *</Text>
                            <TouchableOpacity
                                style={[
                                    styles.uploadArea,
                                    { borderColor: theme.border, backgroundColor: theme.background },
                                    selectedFile && { borderColor: theme.tint, backgroundColor: theme.tint + '10' },
                                ]}
                                onPress={handlePickDocument}
                            >
                                {selectedFile ? (
                                    <View style={styles.fileSelectedInfo}>
                                        <CheckCircle2 size={32} color={theme.tint} />
                                        <Text style={[styles.fileName, { color: theme.text }]} numberOfLines={1}>
                                            {selectedFile.name}
                                        </Text>
                                        <Text style={[styles.uploadSubtext, { color: theme.secondaryText }]}>
                                            Tap to change file
                                        </Text>
                                    </View>
                                ) : (
                                    <View style={styles.uploadPlaceholder}>
                                        <Upload size={32} color={theme.secondaryText} />
                                        <Text style={[styles.uploadText, { color: theme.text }]}>Select PDF Document</Text>
                                        <Text style={[styles.uploadSubtext, { color: theme.secondaryText }]}>
                                            Max file size 10MB
                                        </Text>
                                    </View>
                                )}
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.submitBtn, { backgroundColor: theme.tint }]}
                                onPress={handleSubmit}
                            >
                                <Text style={styles.submitBtnText}>Upload Now</Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </KeyboardAvoidingView>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    keyboardView: {
        width: '100%',
    },
    modalContent: {
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        maxHeight: '90%',
        paddingBottom: Platform.OS === 'ios' ? 40 : 20,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 24,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: 'rgba(0,0,0,0.1)',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '800',
    },
    closeBtn: {
        padding: 4,
    },
    formContainer: {
        padding: 24,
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
    textArea: {
        height: 80,
        paddingTop: 12,
        textAlignVertical: 'top',
    },
    row: {
        flexDirection: 'row',
    },
    flex1: {
        flex: 1,
    },
    uploadArea: {
        height: 140,
        borderWidth: 2,
        borderStyle: 'dashed',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
    },
    uploadPlaceholder: {
        alignItems: 'center',
    },
    uploadText: {
        fontSize: 16,
        fontWeight: '700',
        marginTop: 12,
    },
    uploadSubtext: {
        fontSize: 12,
        marginTop: 4,
    },
    fileSelectedInfo: {
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    fileName: {
        fontSize: 16,
        fontWeight: '600',
        marginTop: 12,
    },
    submitBtn: {
        height: 56,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 32,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    submitBtnText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '700',
    },
});
