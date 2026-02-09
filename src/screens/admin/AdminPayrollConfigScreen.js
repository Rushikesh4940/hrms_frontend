import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Surface, Button, TextInput, Divider, useTheme, Chip, Checkbox } from 'react-native-paper';

const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const AdminPayrollConfigScreen = () => {
    const theme = useTheme();

    // Config State
    const [baseSalary, setBaseSalary] = useState('5000');
    const [hra, setHra] = useState('2000');
    const [allowance, setAllowance] = useState('1000');

    // Work Schedule State
    const [selectedDays, setSelectedDays] = useState(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']); // Default M-F

    // Simulation State
    const [unpaidDays, setUnpaidDays] = useState('0');
    const [workingDays, setWorkingDays] = useState(22); // Calculated based on schedule

    useEffect(() => {
        // Simple approximation: (Selected Days / 7) * 30
        // For accurate monthly calculation, we'd need a specific month/year context
        // This is a rough average for simulation
        const daysPerWeek = selectedDays.length;
        const avgWorkingDays = Math.round((daysPerWeek / 7) * 30);
        setWorkingDays(avgWorkingDays);
    }, [selectedDays]);

    const calculateNet = () => {
        const totalEarning = parseFloat(baseSalary || 0) + parseFloat(hra || 0) + parseFloat(allowance || 0);
        // Avoid division by zero
        const effectiveWorkingDays = workingDays > 0 ? workingDays : 1;
        const perDay = totalEarning / effectiveWorkingDays;

        const deduction = perDay * parseFloat(unpaidDays || 0);
        return {
            gross: totalEarning,
            deduction: deduction,
            net: totalEarning - deduction
        };
    };

    const toggleDay = (day) => {
        if (selectedDays.includes(day)) {
            setSelectedDays(selectedDays.filter(d => d !== day));
        } else {
            setSelectedDays([...selectedDays, day]);
        }
    };

    const { gross, deduction, net } = calculateNet();

    const handleSave = () => {
        Alert.alert("Success", "Salary and Schedule Updated!");
    };

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Surface style={[styles.card, { backgroundColor: theme.colors.surface }]} elevation={2}>
                <Text variant="titleMedium" style={{ marginBottom: 16, color: theme.colors.primary, fontWeight: 'bold' }}>
                    Select Employee (Mock: John Doe)
                </Text>

                <Text variant="titleLarge" style={{ marginBottom: 16 }}>Work Schedule</Text>
                <Text variant="bodyMedium" style={{ marginBottom: 10 }}>Select Working Days</Text>
                <View style={styles.daysContainer}>
                    {DAYS_OF_WEEK.map(day => (
                        <Chip
                            key={day}
                            selected={selectedDays.includes(day)}
                            onPress={() => toggleDay(day)}
                            showSelectedOverlay
                            style={styles.dayChip}
                            textStyle={{ fontSize: 12 }}
                        >
                            {day}
                        </Chip>
                    ))}
                </View>
                <Text variant="bodySmall" style={{ marginBottom: 20, color: '#757575' }}>
                    Est. Working Days/Month: {workingDays}
                </Text>

                <Divider style={{ marginVertical: 10 }} />

                <Text variant="titleLarge" style={{ marginBottom: 20, marginTop: 10 }}>Salary Structure</Text>

                <InputRow label="Basic Salary" value={baseSalary} setter={setBaseSalary} />
                <InputRow label="HRA" value={hra} setter={setHra} />
                <InputRow label="Special Allowance" value={allowance} setter={setAllowance} />

                <Divider style={{ marginVertical: 20 }} />

                <Button mode="contained" onPress={handleSave} style={{ marginBottom: 20 }}>
                    Save Configuration
                </Button>
            </Surface>

            <Surface style={[styles.card, { backgroundColor: theme.colors.surface, marginTop: 20 }]} elevation={2}>
                <Text variant="titleLarge" style={{ marginBottom: 16, color: theme.colors.tertiary }}>Payout Simulator</Text>
                <Text variant="bodyMedium" style={{ marginBottom: 20 }}>Simulate deductions based on unpaid leaves for the current month.</Text>

                <TextInput
                    label="Unpaid Leave Days"
                    value={unpaidDays}
                    onChangeText={setUnpaidDays}
                    mode="outlined"
                    keyboardType="numeric"
                    style={{ marginBottom: 20 }}
                />

                <View style={styles.resultBox}>
                    <ResultRow label="Gross Salary" value={`$${gross.toFixed(2)}`} />
                    <ResultRow label={`Deduction (${unpaidDays} days)`} value={`-$${deduction.toFixed(2)}`} color={theme.colors.error} />
                    <Divider style={{ marginVertical: 10 }} />
                    <ResultRow label="Net Payout" value={`$${net.toFixed(2)}`} bold size="headlineSmall" color={theme.colors.primary} />
                </View>
            </Surface>
        </ScrollView>
    );
};

const InputRow = ({ label, value, setter }) => (
    <TextInput
        label={label}
        value={value}
        onChangeText={setter}
        mode="outlined"
        keyboardType="numeric"
        style={{ marginBottom: 12 }}
        left={<TextInput.Affix text="$" />}
    />
);

const ResultRow = ({ label, value, color, bold, size }) => (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
        <Text variant={size || "bodyLarge"} style={{ color: '#757575' }}>{label}</Text>
        <Text variant={size || "bodyLarge"} style={{ fontWeight: bold ? 'bold' : 'normal', color: color || '#000' }}>{value}</Text>
    </View>
);

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16 },
    card: { padding: 20, borderRadius: 16 },
    resultBox: { backgroundColor: '#F5F5F5', padding: 16, borderRadius: 12 },
    daysContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
    dayChip: { marginBottom: 8 }
});

export default AdminPayrollConfigScreen;
