import * as Location from 'expo-location';
import { Stack } from 'expo-router';
import { push, ref } from 'firebase/database';
import { useState } from 'react';
import { db } from '../firebaseConfig';

import {
    ActivityIndicator,
    Alert,
    Button,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import {
    SafeAreaProvider,
    SafeAreaView
} from 'react-native-safe-area-context';

const App = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [accuration, setAccuration] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const createOneButtonAlert = () =>
    Alert.alert('Success', 'Berhasil menambahkan data', [
      {
        text: 'OK',
        onPress: () => console.log('OK Pressed'),
      },
    ]);

  // Get current location
  const getCoordinates = async () => {
    try {
      setLoading(true);

      // Cek layanan lokasi
      const isServicesEnabled =
        await Location.hasServicesEnabledAsync();

      if (!isServicesEnabled) {
        if (Platform.OS === 'android') {
          try {
            await Location.enableNetworkProviderAsync();
          } catch {
            Alert.alert(
              'Layanan Lokasi Nonaktif',
              'Silakan aktifkan GPS atau layanan lokasi di pengaturan perangkat.'
            );
            return;
          }
        } else {
          Alert.alert(
            'Layanan Lokasi Nonaktif',
            'Silakan aktifkan layanan lokasi di pengaturan perangkat.'
          );
          return;
        }
      }

      // Meminta izin lokasi
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Izin Ditolak',
          'Aplikasi memerlukan izin untuk mengakses lokasi perangkat.'
        );
        return;
      }

      // Mengambil posisi saat ini
      let currentLocation: Location.LocationObject | null = null;

      try {
        currentLocation =
          await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Balanced,
          });
      } catch (posError) {
        console.warn(
          'Gagal mendapatkan posisi realtime, mencoba posisi terakhir:',
          posError
        );

        currentLocation =
          await Location.getLastKnownPositionAsync({});
      }

      if (!currentLocation) {
        Alert.alert(
          'Gagal Mendapatkan Lokasi',
          'Tidak dapat menentukan lokasi saat ini. Pastikan GPS aktif dan coba kembali.'
        );
        return;
      }

      const coords =
        `${currentLocation.coords.latitude},${currentLocation.coords.longitude}`;

      setLocation(coords);

      const accuracy = currentLocation.coords.accuracy;

      setAccuration(
        accuracy != null ? `${accuracy.toFixed(1)} m` : '-'
      );

    } catch (error: any) {
      console.error('Error saat mengambil koordinat:', error);

      Alert.alert(
        'Error Lokasi',
        error?.message ||
          'Terjadi kesalahan saat mengambil koordinat lokasi.'
      );

    } finally {
      setLoading(false);
    }
  };

  // Save location to Firebase
  const handleSave = async () => {
    if (!name.trim() || !location.trim()) {
      Alert.alert(
        'Data Belum Lengkap',
        'Nama dan koordinat lokasi wajib diisi.'
      );
      return;
    }

    try {
      setSaving(true);

      const locationsRef = ref(db, 'points/');

      const newLocation = await push(locationsRef, {
        name: name,
        description: description,
        coordinates: location,
        accuration: accuration,
      });

      console.log(
        'Berhasil menyimpan data:',
        newLocation.key
      );

      setName('');
      setDescription('');
      setLocation('');
      setAccuration('');

      createOneButtonAlert();

    } catch (error) {
      console.error('Error adding document:', error);

      Alert.alert(
        'Error',
        'Gagal menyimpan data lokasi.'
      );

    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaProvider style={{ flex: 1, backgroundColor: 'white' }}>
      <SafeAreaView style={{ flex: 1 }}>
        <Stack.Screen options={{ title: 'Input Location' }} />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.inputTitle}>Nama</Text>

          <TextInput
            style={styles.input}
            placeholder="Isikan nama objek"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.inputTitle}>Deskripsi</Text>

          <TextInput
            editable
            multiline
            numberOfLines={4}
            style={styles.textInput}
            placeholder="Isikan deskripsi objek"
            value={description}
            onChangeText={setDescription}
          />

          <Text style={styles.inputTitle}>Koordinat</Text>

          <TextInput
            style={styles.input}
            placeholder="Isikan koordinat (contoh: -6.200000,106.816666)"
            value={location}
            onChangeText={setLocation}
          />

          <Text style={styles.inputTitle}>Akurasi</Text>

          <TextInput
            style={styles.input}
            placeholder="Isikan akurasi (contoh: 5 meter)"
            value={accuration}
            onChangeText={setAccuration}
          />

          <View style={styles.button}>
            {loading ? (
              <ActivityIndicator
                size="small"
                color="#007AFF"
                style={styles.loader}
              />
            ) : (
              <Button
                title="Get Current Location"
                onPress={getCoordinates}
                disabled={loading || saving}
              />
            )}
          </View>

          <View style={styles.button}>
            {saving ? (
              <ActivityIndicator
                size="small"
                color="#007AFF"
              />
            ) : (
              <Button
                title="Save"
                onPress={handleSave}
                disabled={loading || saving}
              />
            )}
          </View>

        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 24,
  },

  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
  },

  textInput: {
    padding: 10,
    borderWidth: 1,
    margin: 12,
    borderRadius: 5,
    height: 100,
    textAlignVertical: 'top',
  },

  inputTitle: {
    marginLeft: 12,
    marginTop: 12,
    fontSize: 16,
    fontWeight: '600',
  },

  button: {
    margin: 12,
  },

  loader: {
    paddingVertical: 8,
  },
});

export default App;
