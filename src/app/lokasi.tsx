import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { initializeApp } from 'firebase/app';
import { getDatabase, onValue, ref } from 'firebase/database';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, RefreshControl, SectionList, StyleSheet, View } from 'react-native';

interface LocationItem {
    id: string;
    name: string;
    description: string;
    coordinates: string;
    accuration: string;
}

interface LocationSection {
    title: string;
    data: LocationItem[];
}

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDLlNCEqwUXCIwpr1SPG39h4-nrfR6SS7w",
    authDomain: "pgpbl2026-9f522.firebaseapp.com",
    databaseURL: "https://pgpbl2026-9f522-default-rtdb.firebaseio.com",
    projectId: "pgpbl2026-9f522",
    storageBucket: "pgpbl2026-9f522.firebasestorage.app",
    messagingSenderId: "365345347716",
    appId: "1:365345347716:web:5de9f4d4402975c81e8ad1"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);


export default function LokasiScreen() {
    const [sections, setSections] = useState<LocationSection[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);


    useEffect(() => {
        const pointsRef = ref(db, 'points/');


        // Listen for data changes
        const unsubscribe = onValue(pointsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                // Transform the Firebase object into an array
                const pointsArray = Object.keys(data).map(key => ({
                    id: key,
                    ...data[key]
                }));


                // Format for SectionList
                const formattedData = [{
                    title: 'Lokasi Tersimpan',
                    data: pointsArray
                }];
                setSections(formattedData);
            } else {
                setSections([]);
            }
            setLoading(false);
        }, (error) => {
            console.error(error);
            setLoading(false);
        });


        // Cleanup listener on component unmount
        return () => unsubscribe();
    }, []);


    const onRefresh = useCallback(() => {
        setRefreshing(true);
        // Since Firebase provides real-time data, we can simulate a refresh
        // for UX purposes. A real data refetch isn't strictly necessary unless
        // you want to force a re-read from the server.
        setTimeout(() => {
            setRefreshing(false);
        }, 1000);
    }, []);


    if (loading) {
        return (
            <ThemedView style={styles.container}>
                <ActivityIndicator size="large" />
            </ThemedView>
        );
    }


    return (
        <View style={styles.container}>
            {sections.length > 0 ? (
                <SectionList
                    sections={sections}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <View style={styles.item}>
                            <ThemedText style={styles.itemName}>{item.name}</ThemedText>
                            <ThemedText style={styles.itemData}>{item.description}</ThemedText>
                            <ThemedText style={styles.itemData}>{item.coordinates}</ThemedText>
                        </View>
                    )}
                    renderSectionHeader={({ section: { title } }) => (
                        <ThemedText style={styles.header}>{title}</ThemedText>
                    )}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                    }
                />
            ) : (
                <ThemedView style={styles.container}>
                    <ThemedText>Tidak ada data lokasi tersimpan.</ThemedText>
                </ThemedView>
            )}
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 30,
        paddingTop: 22,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff7ecff',
    },
    item: {
        backgroundColor: 'rgb(124, 201, 245)',
        padding: 10,
        marginVertical: 5,
        marginHorizontal: 50,
        borderRadius: 8,
    },
    itemName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000000ff',
    },
    itemData: {
        fontSize: 14,
        color: '#000000ff',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        backgroundColor: '#676767ff',
        color: '#ffffffff',
        padding: 16,
    },
});
