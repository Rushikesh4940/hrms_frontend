import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { Text, Surface, Button, List, Divider, useTheme, IconButton } from 'react-native-paper';

const PayrollScreen = () => {
    const theme = useTheme();
    const [expandedId, setExpandedId] = useState(null);

    // Mock Salary Data
    const salaryHistory = [
        {
            id: 1,
            month: 'January 2026',
            netPay: '$4,200',
            paidOn: '31 Jan 2026',
            status: 'Paid',
            details: {
                earnings: { basic: 2500, hra: 1000, allowance: 1200 },
                deductions: { pf: 300, tax: 200 }
            }
        },
        {
            id: 2,
            month: 'December 2025',
            netPay: '$4,200',
            paidOn: '31 Dec 2025',
            status: 'Paid',
            details: {
                earnings: { basic: 2500, hra: 1000, allowance: 1200 },
                deductions: { pf: 300, tax: 200 }
            }
        },
        {
            id: 3,
            month: 'November 2025',
            netPay: '$4,200',
            paidOn: '30 Nov 2025',
            status: 'Paid',
            details: {
                earnings: { basic: 2500, hra: 1000, allowance: 1200 },
                deductions: { pf: 300, tax: 200 }
            }
        },
    ];

    const toggleExpand = (id) => {
        setExpandedId(expandedId === id ? null : id);
    };

    const handleDownload = (month) => {
        Alert.alert("Download Started", `Downloading payslip for ${month}...`);
    };

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
                <Text variant="titleMedium" style={{ color: theme.colors.outline }}>Total Annual Earnings</Text>
                <Text variant="displaySmall" style={{ color: theme.colors.primary, fontWeight: 'bold' }}>$50,400</Text>
            </View>

            <View style={styles.listContainer}>
                <Text variant="titleMedium" style={styles.listTitle}>Salary History</Text>

                {salaryHistory.map((item) => (
                    <Surface key={item.id} style={[styles.card, { backgroundColor: theme.colors.surface }]} elevation={1}>
                        <TouchableOpacity onPress={() => toggleExpand(item.id)} activeOpacity={0.8}>
                            <View style={styles.cardHeader}>
                                <View style={styles.iconBox}>
                                    <IconButton icon="file-document-outline" iconColor={theme.colors.primary} size={24} />
                                </View>
                                <View style={{ flex: 1, marginLeft: 10 }}>
                                    <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>{item.month}</Text>
                                    <Text variant="bodySmall" style={{ color: theme.colors.outline }}>Paid on {item.paidOn}</Text>
                                </View>
                                <View style={{ alignItems: 'flex-end' }}>
                                    <Text variant="titleMedium" style={{ fontWeight: 'bold', color: theme.colors.primary }}>{item.netPay}</Text>
                                    <Text variant="labelSmall" style={{ color: '#2E7D32', backgroundColor: '#E8F5E9', paddingHorizontal: 6, borderRadius: 4 }}>{item.status}</Text>
                                </View>
                            </View>
                        </TouchableOpacity>

                        {expandedId === item.id && (
                            <View style={styles.expandedContent}>
                                <Divider style={{ marginVertical: 12 }} />
                                <Text variant="titleSmall" style={{ color: theme.colors.primary, marginBottom: 8 }}>Earnings</Text>
                                <Row label="Basic Salary" value={`$${item.details.earnings.basic}`} />
                                <Row label="HRA" value={`$${item.details.earnings.hra}`} />
                                <Row label="Special Allowance" value={`$${item.details.earnings.allowance}`} />

                                <Divider style={{ marginVertical: 12 }} />
                                <Text variant="titleSmall" style={{ color: theme.colors.error, marginBottom: 8 }}>Deductions</Text>
                                <Row label="Provident Fund" value={`-$${item.details.deductions.pf}`} />
                                <Row label="Professional Tax" value={`-$${item.details.deductions.tax}`} />

                                <Button
                                    mode="outlined"
                                    icon="download"
                                    style={styles.downloadBtn}
                                    onPress={() => handleDownload(item.month)}
                                >
                                    Download Payslip
                                </Button>
                            </View>
                        )}
                    </Surface>
                ))}
            </View>
        </ScrollView>
    );
};

const Row = ({ label, value }) => (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
        <Text variant="bodyMedium" style={{ color: '#757575' }}>{label}</Text>
        <Text variant="bodyMedium" style={{ fontWeight: '500' }}>{value}</Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 24,
        marginBottom: 10,
        elevation: 1,
    },
    listContainer: {
        padding: 16,
    },
    listTitle: {
        marginBottom: 16,
        fontWeight: 'bold',
        color: '#757575',
    },
    card: {
        borderRadius: 12,
        marginBottom: 12,
        overflow: 'hidden',
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    iconBox: {
        backgroundColor: '#F5F5F7',
        borderRadius: 8,
        width: 48,
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
    },
    expandedContent: {
        paddingHorizontal: 16,
        paddingBottom: 16,
        backgroundColor: '#FAFAFA',
    },
    downloadBtn: {
        marginTop: 16,
        borderColor: '#E0E0E0',
    }
});

export default PayrollScreen;
