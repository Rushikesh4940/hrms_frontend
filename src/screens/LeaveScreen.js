import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Surface, Button, TextInput, SegmentedButtons, useTheme, Chip, Avatar } from 'react-native-paper';

const LeaveScreen = () => {
    const theme = useTheme();
    const [view, setView] = useState('history'); // history | apply | team

    // Apply Form State
    const [leaveType, setLeaveType] = useState('sick');
    const [fromDate, setFromDate] = useState('');
    const [reason, setReason] = useState('');
    const [duration, setDuration] = useState('');

    // Mock History
    const history = [
        { id: 1, type: 'Sick Leave', date: '20 Jan 2026', days: 2, status: 'Approved' },
        { id: 2, type: 'Casual Leave', date: '15 Dec 2025', days: 1, status: 'Approved' },
        { id: 3, type: 'Casual Leave', date: '10 Nov 2025', days: 3, status: 'Rejected' },
    ];

    // Mock Team Status
    const teamLeaves = [
        { id: 101, name: 'Alice Walker', dept: 'Engineering', date: 'Today', status: 'Sick Leave' },
        { id: 102, name: 'Bob Jones', dept: 'Engineering', date: 'Tomorrow', status: 'Casual Leave' },
    ];

    const handleSubmit = () => {
        if (!fromDate || !reason || !duration) {
            Alert.alert("Error", "Please fill all fields");
            return;
        }
        Alert.alert("Success", "Leave Application Submitted!");
        setView('history');
        setFromDate('');
        setReason('');
        setDuration('');
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.segmentContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <SegmentedButtons
                        value={view}
                        onValueChange={setView}
                        buttons={[
                            { value: 'history', label: 'My Leaves' },
                            { value: 'apply', label: 'Apply' },
                            { value: 'team', label: 'Team Status', icon: 'account-group' },
                        ]}
                        style={{ minWidth: 350 }}
                    />
                </ScrollView>
            </View>

            {view === 'history' && (
                <ScrollView contentContainerStyle={styles.listContent}>
                    {history.map((item) => (
                        <Surface key={item.id} style={[styles.historyCard, { backgroundColor: theme.colors.surface }]} elevation={1}>
                            <View>
                                <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>{item.type}</Text>
                                <Text variant="bodySmall" style={{ color: theme.colors.outline }}>{item.date} • {item.days} Day(s)</Text>
                            </View>
                            <Chip
                                icon={item.status === 'Approved' ? 'check' : 'close'}
                                style={{ backgroundColor: item.status === 'Approved' ? '#E8F5E9' : '#FFEBEE' }}
                                textStyle={{ color: item.status === 'Approved' ? '#2E7D32' : '#C62828' }}
                            >
                                {item.status}
                            </Chip>
                        </Surface>
                    ))}
                </ScrollView>
            )}

            {view === 'apply' && (
                <ScrollView contentContainerStyle={styles.formContent}>
                    <Surface style={[styles.formCard, { backgroundColor: theme.colors.surface }]} elevation={2}>
                        <Text variant="titleLarge" style={{ marginBottom: 20, color: theme.colors.primary }}>New Application</Text>

                        <Text variant="labelLarge" style={{ marginBottom: 8 }}>Leave Type</Text>
                        <View style={styles.chipRow}>
                            {['Sick', 'Casual', 'Earned'].map((type) => (
                                <Chip
                                    key={type}
                                    selected={leaveType === type.toLowerCase()}
                                    onPress={() => setLeaveType(type.toLowerCase())}
                                    style={{ marginRight: 8 }}
                                    showSelectedOverlay
                                >
                                    {type}
                                </Chip>
                            ))}
                        </View>

                        <TextInput
                            label="Start Date (DD/MM/YYYY)"
                            value={fromDate}
                            onChangeText={setFromDate}
                            mode="outlined"
                            style={styles.input}
                        />
                        <TextInput
                            label="Duration (Days)"
                            value={duration}
                            onChangeText={setDuration}
                            keyboardType="numeric"
                            mode="outlined"
                            style={styles.input}
                        />
                        <TextInput
                            label="Reason"
                            value={reason}
                            onChangeText={setReason}
                            mode="outlined"
                            multiline
                            numberOfLines={3}
                            style={styles.input}
                        />

                        <Button
                            mode="contained"
                            onPress={handleSubmit}
                            style={styles.submitBtn}
                            contentStyle={{ paddingVertical: 6 }}
                        >
                            Submit Application
                        </Button>
                    </Surface>
                </ScrollView>
            )}

            {view === 'team' && (
                <ScrollView contentContainerStyle={styles.listContent}>
                    <Text variant="titleMedium" style={{ marginVertical: 10, color: theme.colors.outline }}>Engineering Dept • Who's Away?</Text>
                    {teamLeaves.map((item) => (
                        <Surface key={item.id} style={[styles.teamCard, { backgroundColor: theme.colors.surface }]} elevation={1}>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Avatar.Text size={40} label={item.name.substring(0, 2)} style={{ backgroundColor: theme.colors.primaryContainer }} />
                                <View style={{ marginLeft: 12 }}>
                                    <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>{item.name}</Text>
                                    <Text variant="bodySmall" style={{ color: theme.colors.outline }}>{item.status}</Text>
                                </View>
                            </View>
                            <Text variant="labelLarge" style={{ color: theme.colors.tertiary, fontWeight: 'bold' }}>{item.date}</Text>
                        </Surface>
                    ))}
                </ScrollView>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    segmentContainer: { padding: 16 },
    listContent: { paddingHorizontal: 16 },
    historyCard: { padding: 16, borderRadius: 12, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    formContent: { paddingHorizontal: 16 },
    formCard: { padding: 20, borderRadius: 16 },
    chipRow: { flexDirection: 'row', marginBottom: 16 },
    input: { backgroundColor: 'transparent', marginBottom: 16 },
    submitBtn: { marginTop: 8, borderRadius: 12 },
    teamCard: { padding: 12, borderRadius: 12, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }
});

export default LeaveScreen;
