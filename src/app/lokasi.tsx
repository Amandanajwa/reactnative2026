import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import { useRouter } from 'expo-router';
import { onValue, ref, remove } from 'firebase/database';
import { useCallback, useEffect, useState } from 'react';
import { db } from '../firebaseConfig';

import {
    ActivityIndicator,
    Alert,
    RefreshControl,
    SectionList,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';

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

export default function LokasiScreen() {
    const [sections, setSections] = useState<LocationSection[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    // get route from useRouter
const router = useRouter();


    useEffect(() => {
        const pointsRef = ref(db, 'points/');

        const unsubscribe = onValue(
            pointsRef,
            (snapshot) => {
                const data = snapshot.val();

                if (data) {
                    const pointsArray: LocationItem[] = Object.keys(data).map(
                        (key) => ({
                            id: key,
                            ...data[key]
                        })
                    );

                    setSections([
                        {
                            title: 'Lokasi Tersimpan',
                            data: pointsArray
                        }
                    ]);
                } else {
                    setSections([]);
                }

                setLoading(false);
            },
            (error) => {
                console.error('Gagal mengambil data lokasi:', error);
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    const onRefresh = useCallback(() => {
        setRefreshing(true);

        setTimeout(() => {
            setRefreshing(false);
        }, 1000);
    }, []);

    const handleDelete = (id: string) => {
        Alert.alert(
            'Hapus Lokasi',
            'Apakah Anda yakin ingin menghapus lokasi ini?',
            [
                {
                    text: 'Batal',
                    style: 'cancel'
                },
                {
                    text: 'Hapus',
                    onPress: async () => {
                        try {
                            const pointRef = ref(db, `points/${id}`);
                            await remove(pointRef);
                        } catch (error) {
                            console.error('Gagal menghapus lokasi:', error);
                            Alert.alert('Error', 'Data lokasi gagal dihapus.');
                        }
                    },
                    style: 'destructive'
                }
            ]
        );
    };

    // Navigate to form edit screen
const handleEdit = (item) => {
  router.push({
    pathname: "/formeditlocation",
    params: {
      id: item.id,
      name: item.name,
	   Description: item.description,
      coordinates: item.coordinates,
      accuration: item.accuration || ''
    }
  });
};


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
                        <View style={styles.viewItem}>
                            <View style={styles.item}>
                                <ThemedText style={styles.itemName}>
                                    {item.name}
                                </ThemedText>

                                <ThemedText style={styles.itemData}>
                                    {item.description}
                                </ThemedText>

                                <ThemedText style={styles.itemData}>
                                    {item.coordinates}
                                </ThemedText>
                            </View>

                            <TouchableOpacity
                                onPress={() => handleDelete(item.id)}
                                style={styles.deleteButton}
                            >
                                <FontAwesome6
                                    name="trash"
                                    size={18}
                                    iconStyle="solid"
                                    color="#f00"
                                />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.deleteButton}>
                                <FontAwesome6 name="pencil" size={24} iconStyle="solid" color="#ffa500ff" />
                            </TouchableOpacity>
                        </View>
                    )}
                    renderSectionHeader={({ section: { title } }) => (
                        <ThemedText style={styles.header}>
                            {title}
                        </ThemedText>
                    )}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                        />
                    }
                />
            ) : (
                <ThemedView style={styles.container}>
                    <ThemedText>
                        Tidak ada data lokasi tersimpan.
                    </ThemedText>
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
        backgroundColor: '#fff7ecff'
    },

    item: {
        flex: 1,
        backgroundColor: 'rgb(124, 201, 245)',
        padding: 10,
        marginVertical: 5,
        marginHorizontal: 10,
        borderRadius: 8
    },

    itemName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000000ff'
    },

    itemData: {
        fontSize: 14,
        color: '#000000ff'
    },

    header: {
        fontSize: 24,
        fontWeight: 'bold',
        backgroundColor: '#676767ff',
        color: '#ffffffff',
        padding: 16
    },

    deleteButton: {
        padding: 10,
        marginRight: 12
    },

    viewItem: {
        width: '100%',
        paddingHorizontal: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    viewButton: {
  flexDirection: 'row',
  alignItems: 'center',
    }
});
