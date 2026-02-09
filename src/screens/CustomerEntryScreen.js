import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { Text, TextInput, Button, useTheme, ActivityIndicator, Surface, Avatar } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const CustomerEntryScreen = ({ navigation }) => {
    const theme = useTheme();
    const [image, setImage] = useState(null);
    const [processing, setProcessing] = useState(false);

    // Form State
    const [name, setName] = useState('');
    const [title, setTitle] = useState('');
    const [company, setCompany] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');

    const handleImageSelection = () => {
        Alert.alert(
            "Select Image Source",
            "Choose how you want to add the card image",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Take Photo", onPress: takePhoto },
                { text: "Choose from Gallery", onPress: pickFromGallery },
            ]
        );
    };

    const takePhoto = async () => {
        const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

        if (permissionResult.granted === false) {
            Alert.alert("Permission Required", "Camera access is required to take photos!");
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
            processImage(result.assets[0].uri);
        }
    };

    const pickFromGallery = async () => {
        // No permissions request is necessary for launching the image library
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
            processImage(result.assets[0].uri);
        }
    };

    const processImage = async (uri) => {
        setProcessing(true);
        // Simulate OCR Processing Delay
        setTimeout(() => {
            setProcessing(false);
            // Mock Data Extraction
            setName('John Doe');
            setTitle('Sales Director');
            setCompany('Tech Solutions Inc.');
            setEmail('john.doe@techsolutions.com');
            setPhone('+1 (555) 123-4567');
            setAddress('123 Innovation Dr, Tech City, CA');

            Alert.alert("OCR Success", "Customer details extracted from card!");
        }, 2500);
    };

    const handleSave = () => {
        // Here you would save the customer to your backend/state
        Alert.alert("Success", "Customer added successfully!", [
            { text: "OK", onPress: () => navigation.goBack() }
        ]);
    };

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Surface style={styles.imageSection} elevation={2}>
                {image ? (
                    <Image source={{ uri: image }} style={styles.cardImage} />
                ) : (
                    <View style={[styles.placeholder, { backgroundColor: theme.colors.surfaceVariant }]}>
                        <MaterialCommunityIcons name="card-account-details-outline" size={60} color={theme.colors.outline} />
                        <Text style={{ marginTop: 10, color: theme.colors.outline }}>No Card Scanned</Text>
                    </View>
                )}

                {processing && (
                    <View style={styles.processingOverlay}>
                        <ActivityIndicator size="large" color={theme.colors.primary} />
                        <Text style={{ marginTop: 10, fontWeight: 'bold', color: theme.colors.primary }}>Scanning Card...</Text>
                    </View>
                )}
            </Surface>

            <View style={styles.actionButtons}>
                <Button
                    mode="contained-tonal"
                    icon="camera"
                    onPress={handleImageSelection}
                    disabled={processing}
                    style={styles.scanButton}
                >
                    Scan / Upload Card
                </Button>
            </View>

            <Surface style={[styles.formSection, { backgroundColor: theme.colors.surface }]} elevation={1}>
                <Text variant="titleMedium" style={{ marginBottom: 15, fontWeight: 'bold' }}>Customer Details</Text>

                <TextInput
                    label="Full Name"
                    value={name}
                    onChangeText={setName}
                    mode="outlined"
                    style={styles.input}
                    left={<TextInput.Icon icon="account" />}
                />
                <TextInput
                    label="Job Title"
                    value={title}
                    onChangeText={setTitle}
                    mode="outlined"
                    style={styles.input}
                    left={<TextInput.Icon icon="briefcase" />}
                />
                <TextInput
                    label="Company"
                    value={company}
                    onChangeText={setCompany}
                    mode="outlined"
                    style={styles.input}
                    left={<TextInput.Icon icon="domain" />}
                />
                <TextInput
                    label="Email"
                    value={email}
                    onChangeText={setEmail}
                    mode="outlined"
                    style={styles.input}
                    keyboardType="email-address"
                    left={<TextInput.Icon icon="email" />}
                />
                <TextInput
                    label="Phone"
                    value={phone}
                    onChangeText={setPhone}
                    mode="outlined"
                    style={styles.input}
                    keyboardType="phone-pad"
                    left={<TextInput.Icon icon="phone" />}
                />
                <TextInput
                    label="Address"
                    value={address}
                    onChangeText={setAddress}
                    mode="outlined"
                    style={styles.input}
                    multiline
                    numberOfLines={2}
                    left={<TextInput.Icon icon="map-marker" />}
                />

                <Button
                    mode="contained"
                    onPress={handleSave}
                    style={styles.saveButton}
                    contentStyle={{ paddingVertical: 5 }}
                >
                    Save Customer
                </Button>
            </Surface>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    imageSection: {
        height: 200,
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    placeholder: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    processingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255,255,255,0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    actionButtons: {
        marginBottom: 20,
    },
    scanButton: {
        borderRadius: 12,
    },
    formSection: {
        padding: 20,
        borderRadius: 16,
        marginBottom: 30,
    },
    input: {
        marginBottom: 12,
        backgroundColor: 'transparent',
    },
    saveButton: {
        marginTop: 10,
        borderRadius: 12,
    }
});

export default CustomerEntryScreen;
