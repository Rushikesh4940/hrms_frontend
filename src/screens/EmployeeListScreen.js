import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text, Surface, Avatar, Searchbar, FAB, useTheme } from 'react-native-paper';

const startEmployees = [
    { id: '1', name: 'Rushikesh', role: 'Senior Developer', dept: 'Engineering', image: null },
    { id: '2', name: 'John Doe', role: 'Product Manager', dept: 'Product', image: null },
    { id: '3', name: 'Jane Smith', role: 'UI/UX Designer', dept: 'Design', image: null },
    { id: '4', name: 'Mike Ross', role: 'Legal Consultant', dept: 'Legal', image: null },
    { id: '5', name: 'Rachel Zane', role: 'Paralegal', dept: 'Legal', image: null },
];

const EmployeeListScreen = ({ navigation }) => {
    const theme = useTheme();
    const [searchQuery, setSearchQuery] = useState('');
    const [employees, setEmployees] = useState(startEmployees);

    const onChangeSearch = query => {
        setSearchQuery(query);
        if (query) {
            const filtered = startEmployees.filter(emp =>
                emp.name.toLowerCase().includes(query.toLowerCase()) ||
                emp.dept.toLowerCase().includes(query.toLowerCase())
            );
            setEmployees(filtered);
        } else {
            setEmployees(startEmployees);
        }
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => navigation.navigate('EmployeeDetails', { employee: item })}>
            <Surface style={[styles.card, { backgroundColor: theme.colors.surface }]} elevation={1}>
                <View style={styles.cardContent}>
                    <Avatar.Text
                        size={50}
                        label={item.name.substring(0, 2).toUpperCase()}
                        style={{ backgroundColor: theme.colors.secondaryContainer }}
                        color={theme.colors.onSecondaryContainer}
                    />
                    <View style={styles.textContainer}>
                        <Text variant="titleMedium" style={{ fontWeight: 'bold' }}>{item.name}</Text>
                        <Text variant="bodySmall" style={{ color: theme.colors.outline }}>{item.role}</Text>
                        <Text variant="labelSmall" style={{ color: theme.colors.primary }}>{item.dept}</Text>
                    </View>
                    <Avatar.Icon size={32} icon="chevron-right" style={{ backgroundColor: 'transparent' }} color={theme.colors.outline} />
                </View>
            </Surface>
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Searchbar
                placeholder="Search employees..."
                onChangeText={onChangeSearch}
                value={searchQuery}
                style={styles.searchBar}
                iconColor={theme.colors.primary}
            />
            <FlatList
                data={employees}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
            />
            <FAB
                icon="plus"
                style={[styles.fab, { backgroundColor: theme.colors.tertiary }]}
                color={theme.colors.onPrimary}
                onPress={() => console.log('Add Employee Pressed')}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    searchBar: {
        margin: 16,
        elevation: 2,
        borderRadius: 12,
    },
    listContent: {
        paddingHorizontal: 16,
    },
    card: {
        marginBottom: 12,
        borderRadius: 12,
        padding: 4,
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
    },
    textContainer: {
        flex: 1,
        marginLeft: 16,
    },
    fab: {
        position: 'absolute',
        margin: 16,
        right: 0,
        bottom: 0,
        borderRadius: 16,
    },
});

export default EmployeeListScreen;
