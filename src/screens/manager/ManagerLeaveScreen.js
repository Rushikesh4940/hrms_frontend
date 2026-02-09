import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert, Modal } from 'react-native';
import { Text, Surface, Button, SegmentedButtons, useTheme, Chip, TextInput, IconButton } from 'react-native-paper';

const ManagerLeaveScreen = () => {
    const theme = useTheme();
    const [view, setView] = useState('pending'); // pending | approved
    const [showRevokeModal, setShowRevokeModal] = useState(false);
    const [selectedLeave, setSelectedLeave] = useState(null);
    const [revokeReason, setRevokeReason] = useState('');

    const [requests, setRequests] = useState([
        { id: 1, name: 'Alice', type: 'Sick', date: '01 Feb 2026', status: 'Pending' },
        { id: 2, name: 'Bob', type: 'Casual', date: '05 Feb 2026', status: 'Pending' },
        { id: 3, name: 'Charlie', type: 'Earned', date: '20 Jan 2026', status: 'Approved' },
        { id: 4, name: 'Dave', type: 'Sick', date: '22 Jan 2026', status: 'Approved' },
    ]);

    const handleAction = (id, action) => {
        setRequests(prev => prev.map(req =>
            req.id === id ? { ...req, status: action } : req
        ));
        Alert.alert("Success", `Request ${action}`);
    };

    const initiateRevoke = (leave) => {
        setSelectedLeave(leave);
        setRevokeReason('');
        setShowRevokeModal(true);
    };

    const confirmRevoke = () => {
        if (!revokeReason.trim()) {
            Alert.alert("Required", "Please provide a reason for revocation.");
            return;
        }
        setRequests(prev => prev.map(req =>
            req.id === selectedLeave.id ? { ...req, status: 'Revoked' } : req
        ));
        setShowRevokeModal(false);
        Alert.alert("Revoked", `Leave revoked. Reason: ${revokeReason}`);
    };

    const filteredRequests = requests.filter(req =>
        view === 'pending' ? req.status === 'Pending' : (req.status === 'Approved' || req.status === 'Revoked')
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.segmentContainer}>
                <SegmentedButtons
                    value={view}
                    onValueChange={setView}
                    buttons={[
                        { value: 'pending', label: 'Pending Requests' },
                        { value: 'approved', label: 'Approved / History' },
                    ]}
                />
            </View>

            <ScrollView contentContainerStyle={styles.listContent}>
                {filteredRequests.map((req) => (
                    <Surface key={req.id} style={[styles.card, { backgroundColor: theme.colors.surface }]} elevation={1}>
                        <View style={styles.cardHeader}>
                            <View>
                                <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>{req.name}</Text>
                                <Text variant="bodySmall" style={{ color: theme.colors.outline }}>{req.type} • {req.date}</Text>
                            </View>
                            <Chip
                                style={{ backgroundColor: getStatusColor(req.status, theme).bg }}
                                textStyle={{ color: getStatusColor(req.status, theme).text }}
                            >
                                {req.status}
                            </Chip>
                        </View>

                        <View style={styles.actions}>
                            {req.status === 'Pending' && (
                                <>
                                    <Button mode="outlined" onPress={() => handleAction(req.id, 'Rejected')} textColor={theme.colors.error}>Reject</Button>
                                    <Button mode="contained" onPress={() => handleAction(req.id, 'Approved')} style={{ marginLeft: 10 }}>Approve</Button>
                                </>
                            )}
                            {req.status === 'Approved' && (
                                <Button
                                    mode="text"
                                    icon="alert-circle-outline"
                                    textColor={theme.colors.error}
                                    onPress={() => initiateRevoke(req)}
                                >
                                    Revoke
                                </Button>
                            )}
                            {req.status === 'Revoked' && (
                                <Text variant="labelSmall" style={{ color: theme.colors.error, fontStyle: 'italic' }}>Revoked by Manager</Text>
                            )}
                        </View>
                    </Surface>
                ))}
            </ScrollView>

            <Modal visible={showRevokeModal} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <Surface style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text variant="titleLarge">Revoke Leave</Text>
                            <IconButton icon="close" onPress={() => setShowRevokeModal(false)} />
                        </View>
                        <Text variant="bodyMedium" style={{ marginBottom: 12 }}>
                            You are about to revoke {selectedLeave?.name}'s leave. This action requires a reason.
                        </Text>
                        <TextInput
                            label="Reason for Revocation"
                            value={revokeReason}
                            onChangeText={setRevokeReason}
                            mode="outlined"
                            multiline
                            numberOfLines={3}
                            style={{ marginBottom: 20 }}
                        />
                        <Button mode="contained" buttonColor={theme.colors.error} onPress={confirmRevoke}>
                            Confirm Revoke
                        </Button>
                    </Surface>
                </View>
            </Modal>
        </View>
    );
};

const getStatusColor = (status, theme) => {
    switch (status) {
        case 'Approved': return { bg: '#E8F5E9', text: '#2E7D32' };
        case 'Rejected': return { bg: '#FFEBEE', text: '#C62828' };
        case 'Revoked': return { bg: '#FFF3E0', text: '#E65100' };
        default: return { bg: '#F5F5F5', text: '#757575' };
    }
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    segmentContainer: { padding: 16 },
    listContent: { paddingHorizontal: 16 },
    card: { padding: 16, borderRadius: 12, marginBottom: 12 },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    actions: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center' },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
    modalContent: { padding: 20, borderRadius: 16, backgroundColor: 'white' },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }
});

export default ManagerLeaveScreen;
