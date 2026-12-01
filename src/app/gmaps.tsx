
import { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

import FontAwesome6 from '@react-native-vector-icons/fontawesome6';
import { router } from 'expo-router';
import { onValue, ref } from 'firebase/database';
import MapView, { Marker } from 'react-native-maps';
import { db } from '../firebaseConfig';

interface MarkerData {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
}

export default function MapScreen() {
  const [markers, setMarkers] = useState<MarkerData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const pointsRef = ref(db, 'points/');

    const unsubscribe = onValue(
      pointsRef,
      (snapshot) => {
        const data = snapshot.val();

        if (data) {
          const parsedMarkers: MarkerData[] = Object.keys(data)
            .map((key): MarkerData | null => {
              const point = data[key];

              if (
                typeof point.coordinates !== 'string' ||
                point.coordinates.trim() === ''
              ) {
                return null;
              }

              const [latitude, longitude] =
                point.coordinates.split(',').map(Number);

              if (
                !Number.isFinite(latitude) ||
                !Number.isFinite(longitude) ||
                latitude < -90 ||
                latitude > 90 ||
                longitude < -180 ||
                longitude > 180
              ) {
                console.warn(
                  `Koordinat tidak valid untuk lokasi ${key}:`,
                  point.coordinates
                );

                return null;
              }

              return {
                id: key,
                name: point.name || 'Lokasi tanpa nama',
                latitude,
                longitude
              };
            })
            .filter(
              (marker): marker is MarkerData => marker !== null
            );

          setMarkers(parsedMarkers);
        } else {
          setMarkers([]);
        }

        setLoading(false);
      },
      (error) => {
        console.error('Gagal mengambil data peta:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text>Loading map data...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: -7.7956,
          longitude: 110.3695,
          latitudeDelta: 0.02,
          longitudeDelta: 0.01
        }}
        zoomControlEnabled={true}
      >
        {markers.map((marker) => (
          <Marker
            key={marker.id}
            coordinate={{
              latitude: marker.latitude,
              longitude: marker.longitude
            }}
            title={marker.name}
            description={`Koordinat: ${marker.latitude}, ${marker.longitude}`}
          />
        ))}
      </MapView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/forminputlocation')}
      >
        <FontAwesome6
          name="plus"
          size={24}
          iconStyle="solid"
          color="#fff"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  map: {
    width: '100%',
    height: '100%'
  },

  fab: {
    position: 'absolute',
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    left: 20,
    bottom: 20,
    backgroundColor: '#0275d8',
    borderRadius: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84
  }
});
