import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Alert, Platform, Dimensions } from 'react-native';
import { Text, Button, Surface, ActivityIndicator, useTheme, Avatar } from 'react-native-paper';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const AttendanceScreen = ({ navigation }) => {
    const theme = useTheme();
    const [permission, requestPermission] = useCameraPermissions();
    const [location, setLocation] = useState(null);
    const [errorMsg, setErrorMsg] = useState(null);
    const [isPunching, setIsPunching] = useState(false);
    const [scannedImage, setScannedImage] = useState(null);
    const [cameraRef, setCameraRef] = useState(null);

    // Mock Office Location (e.g., San Francisco)
    const OFFICE_COORDS = { latitude: 37.78825, longitude: -122.4324 };
    const MAX_DISTANCE_METERS = 500; // Allow 500m radius

    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setErrorMsg('Permission to access location was denied');
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            setLocation(location);
        })();
    }, []);

    if (!permission) {
        // Camera permissions are still loading.
        return <View style={styles.loadingContainer}><ActivityIndicator size="large" /></View>;
    }

    if (!permission.granted) {
        // Camera permissions are not granted yet.
        return (
            <View style={styles.container}>
                <Text style={styles.message}>We need your permission to show the camera</Text>
                <Button onPress={requestPermission} mode="contained">Grant Permission</Button>
            </View>
        );
    }

    const handlePunch = async () => {
        setIsPunching(true);
        try {
            // 1. Capture Photo
            if (cameraRef) {
                const photo = await cameraRef.takePictureAsync();
                setScannedImage(photo.uri);
            }

            // 2. Refresh Location
            const currentLocation = await Location.getCurrentPositionAsync({});
            setLocation(currentLocation);

            // 3. Mock Validation (Geo-fencing)
            // Ideally use haversine formula here. For now, we assume success if location exists.

            setTimeout(() => {
                Alert.alert(
                    "Success",
                    `Punched In Successfully!\n\nLocation: ${currentLocation.coords.latitude.toFixed(4)}, ${currentLocation.coords.longitude.toFixed(4)}\nTime: ${new Date().toLocaleTimeString()}`,
                    [{ text: "OK", onPress: () => navigation.navigate('Dashboard') }]
                );
                setIsPunching(false);
            }, 1000); // Fake processing delay

        } catch (error) {
            Alert.alert("Error", "Failed to punch in. Please try again.");
            setIsPunching(false);
        }
    };

    return (
        <View style={styles.container}>
            {!scannedImage ? (
                <CameraView
                    style={styles.camera}
                    facing="front"
                    ref={(ref) => setCameraRef(ref)}
                >
                    <View style={styles.overlay}>
                        <View style={styles.header}>
                            <Text variant="headlineSmall" style={styles.headerText}>Attendance</Text>
                            <Text variant="bodyMedium" style={styles.subText}>Stay within office radius</Text>
                        </View>

                        <View style={styles.faceGuideFrame} />

                        <View style={styles.footer}>
                            <Surface style={styles.statusCard} elevation={2}>
                                <View style={styles.statusRow}>
                                    <MaterialCommunityIcons name="map-marker" size={20} color={location ? theme.colors.primary : theme.colors.error} />
                                    <Text style={[styles.statusText, { color: theme.colors.onSurface }]}>
                                        {errorMsg ? errorMsg : location ? "Location Verified" : "Locating..."}
                                    </Text>
                                </View>
                            </Surface>

                            <Button
                                mode="contained"
                                onPress={handlePunch}
                                loading={isPunching}
                                disabled={isPunching || !location}
                                style={styles.punchButton}
                                contentStyle={styles.punchBtnContent}
                                labelStyle={{ fontSize: 18, fontWeight: 'bold' }}
                            >
                                {isPunching ? "Verifying..." : "Punch In"}
                            </Button>
                        </View>
                    </View>
                </CameraView>
            ) : (
                <View style={styles.previewContainer}>
                    <Avatar.Image size={200} source={{ uri: scannedImage }} />
                    <Text variant="headlineMedium" style={{ marginTop: 20 }}>Processing...</Text>
                    <ActivityIndicator size="large" style={{ marginTop: 20 }} />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#000',
    },
    message: {
        textAlign: 'center',
        paddingBottom: 10,
        color: 'white',
    },
    camera: {
        flex: 1,
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'space-between',
        padding: 20,
    },
    header: {
        alignItems: 'center',
        paddingTop: 40,
    },
    headerText: {
        color: 'white',
        fontWeight: 'bold',
    },
    subText: {
        color: '#e0e0e0',
    },
    faceGuideFrame: {
        width: 250,
        height: 250,
        borderWidth: 2,
        borderColor: 'white',
        borderRadius: 20,
        alignSelf: 'center',
        borderStyle: 'dashed',
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    footer: {
        width: '100%',
        alignItems: 'center',
        marginBottom: 30,
    },
    statusCard: {
        backgroundColor: 'rgba(255,255,255,0.9)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginBottom: 20,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusText: {
        marginLeft: 8,
        fontWeight: '600',
    },
    punchButton: {
        width: '100%',
        borderRadius: 30,
    },
    punchBtnContent: {
        paddingVertical: 8,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    previewContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
    }
});

export default AttendanceScreen;
