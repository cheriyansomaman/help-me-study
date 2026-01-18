import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { useUser } from '@/context/UserContext';
import { router } from 'expo-router';
import { Calendar, GraduationCap, LogOut, MapPin } from 'lucide-react-native';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
    const { user, logout } = useUser();
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    const handleLogout = async () => {
        await logout();
        router.replace('/');
    };

    if (!user) return null;

    const InfoRow = ({ icon: Icon, label, value }: { icon: any, label: string, value: string }) => (
        <View style={[styles.infoRow, { borderColor: theme.border }]}>
            <View style={[styles.infoIcon, { backgroundColor: theme.tint + '10' }]}>
                <Icon size={20} color={theme.tint} />
            </View>
            <View>
                <Text style={[styles.infoLabel, { color: theme.secondaryText }]}>{label}</Text>
                <Text style={[styles.infoValue, { color: theme.text }]}>{value}</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.profileHeader}>
                    <View style={[styles.avatar, { backgroundColor: theme.tint }]}>
                        <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
                    </View>
                    <Text style={[styles.userName, { color: theme.text }]}>{user.name}</Text>
                    <Text style={[styles.userDept, { color: theme.secondaryText }]}>{user.department}</Text>
                </View>

                <View style={[styles.infoCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                    <InfoRow icon={GraduationCap} label="University" value={user.university} />
                    <InfoRow icon={MapPin} label="College" value={user.college} />
                    <InfoRow icon={Calendar} label="Batch" value={`Joined in ${user.yearOfJoin}`} />
                </View>

                <TouchableOpacity
                    style={[styles.logoutBtn, { borderColor: theme.accent }]}
                    onPress={handleLogout}
                >
                    <LogOut size={20} color={theme.accent} />
                    <Text style={[styles.logoutText, { color: theme.accent }]}>Log Out / Change Profile</Text>
                </TouchableOpacity>

                <Text style={[styles.version, { color: theme.secondaryText }]}>
                    HelpMeStudy v1.0.0
                </Text>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        padding: 20,
        alignItems: 'center',
    },
    profileHeader: {
        alignItems: 'center',
        marginBottom: 40,
        marginTop: 20,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 4,
    },
    avatarText: {
        fontSize: 40,
        fontWeight: '800',
        color: '#fff',
    },
    userName: {
        fontSize: 24,
        fontWeight: '800',
    },
    userDept: {
        fontSize: 16,
        marginTop: 4,
    },
    infoCard: {
        width: '100%',
        borderRadius: 20,
        borderWidth: 1,
        padding: 8,
        marginBottom: 40,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    infoIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    infoLabel: {
        fontSize: 12,
        fontWeight: '500',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    infoValue: {
        fontSize: 16,
        fontWeight: '600',
        marginTop: 2,
    },
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 12,
        borderWidth: 1,
        gap: 10,
    },
    logoutText: {
        fontSize: 16,
        fontWeight: '700',
    },
    version: {
        marginTop: 40,
        fontSize: 12,
    },
});
