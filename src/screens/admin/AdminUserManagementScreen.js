import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text, Surface, Avatar, Searchbar, FAB, useTheme, Chip, IconButton } from 'react-native-paper';

const mockUsers = [
    { id: '1', name: 'John Doe', code: 'MGR-002', role: 'manager', isActive: true, dept: 'Engineering' },
    { id: '2', name: 'Jane Smith', code: 'EMP-045', role: 'employee', isActive: true, dept: 'Design' },
    { id: '3', name: 'Mike Ross', code: 'MGR-005', role: 'manager', isActive: false, dept: 'Legal' },
    { id: '4', name: 'Rachel Zane', code: 'EMP-012', role: 'employee', isActive: true, dept: 'Legal' },
];

const AdminUserManagementScreen = ({ navigation }) => {
    const theme = useTheme();
    const [searchQuery, setSearchQuery] = useState('');
    const [users, setUsers] = useState(mockUsers);

    const onChangeSearch = query => {
        setSearchQuery(query);
        if (query) {
            const filtered = mockUsers.filter(u =>
                u.name.toLowerCase().includes(query.toLowerCase()) ||
                u.code.toLowerCase().includes(query.toLowerCase())
            );
            setUsers(filtered);
        } else {
            setUsers(mockUsers);
        }
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => navigation.navigate('AdminAddEditUser', { user: item })}>
            <Surface style={[styles.card, { backgroundColor: theme.colors.surface }]} elevation={1}>
                <View style={styles.cardContent}>
                    <Avatar.Text
                        size={40}
                        label={item.name.substring(0, 2).toUpperCase()}
                        style={{ backgroundColor: item.isActive ? theme.colors.primaryContainer : theme.colors.surfaceDisabled }}
                        color={item.isActive ? theme.colors.primary : theme.colors.outline}
                    />
                    <View style={styles.textContainer}>
                        <Text variant="titleMedium" style={{ fontWeight: 'bold', color: item.isActive ? theme.colors.onSurface : theme.colors.outline }}>
                            {item.name}
                        </Text>
                        <Text variant="bodySmall" style={{ color: theme.colors.outline }}>{item.code} • {item.dept}</Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                        <Chip style={{ backgroundColor: theme.colors.secondaryContainer }} textStyle={{ fontSize: 10 }}>{item.role}</Chip>
                        {!item.isActive && <Text variant="labelSmall" style={{ color: theme.colors.error, marginTop: 4 }}>Inactive</Text>}
                    </View>
                    <IconButton icon="chevron-right" size={20} />
                </View>
            </Surface>
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Searchbar
                placeholder="Search users..."
                onChangeText={onChangeSearch}
                value={searchQuery}
                style={styles.searchBar}
            />
            <FlatList
                data={users}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
            />
            <FAB
                icon="plus"
                label="Add User"
                style={[styles.fab, { backgroundColor: theme.colors.tertiary }]}
                color={theme.colors.onPrimary}
                onPress={() => navigation.navigate('AdminAddEditUser')}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    searchBar: { margin: 16, borderRadius: 12, elevation: 2 },
    listContent: { paddingHorizontal: 16, paddingBottom: 80 },
    card: { marginBottom: 10, borderRadius: 12, overflow: 'hidden' },
    cardContent: { flexDirection: 'row', alignItems: 'center', padding: 12 },
    textContainer: { flex: 1, marginLeft: 12 },
    fab: { position: 'absolute', margin: 16, right: 0, bottom: 0, borderRadius: 16 },
});

export default AdminUserManagementScreen;
