
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AnimatedIcon } from '@/components/animated-icon';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const COLORS = {
  background: '#F5F7FA',
  navy: '#142B4A',
  blue: '#3978B9',
  text: '#26384D',
  muted: '#8290A3',
  border: '#E5EAF0',
  white: '#FFFFFF',
};

export default function HomeScreen() {
  const profile = [
    { label: 'Nama Lengkap', value: 'Amanda Najwa Paramitha' },
    { label: 'NIM', value: '24/544991/SV/25586' },
    { label: 'Kelas', value: 'B' },
    {
      label: 'Mata Kuliah',
      value: 'Pemrograman Geospasial Berbasis Lokasi',
    },
  ];

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['left', 'right']}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          contentInsetAdjustmentBehavior="automatic"
        >
          {/* HEADER */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <AnimatedIcon />
            </View>

            <ThemedText style={styles.eyebrow}>
              UNIVERSITAS GADJAH MADA
            </ThemedText>

            <ThemedText style={styles.title}>
              PGPBL
            </ThemedText>

            <ThemedText style={styles.subtitle}>
              REACT NATIVE 2026
            </ThemedText>

            <View style={styles.divider} />
          </View>

          {/* PROFILE CARD */}
          <View style={styles.profileCard}>
            <View style={styles.cardHeader}>
              <View>
                <ThemedText style={styles.cardEyebrow}>
                  STUDENT INFORMATION
                </ThemedText>

                <ThemedText style={styles.cardTitle}>
                  Profil Mahasiswa
                </ThemedText>
              </View>

              <View style={styles.badge}>
                <ThemedText style={styles.badgeText}>
                  AKTIF
                </ThemedText>
              </View>
            </View>

            <View style={styles.separator} />

            {profile.map((item, index) => (
              <View key={item.label}>
                <View style={styles.profileRow}>
                  <ThemedText style={styles.label}>
                    {item.label}
                  </ThemedText>

                  <ThemedText style={styles.value}>
                    {item.value}
                  </ThemedText>
                </View>

                {index !== profile.length - 1 && (
                  <View style={styles.rowDivider} />
                )}
              </View>
            ))}
          </View>

          {/* FOOTER */}
          <View style={styles.footer}>
            <ThemedText style={styles.footerText}>
              GEOSPATIAL INFORMATION SYSTEM
            </ThemedText>

            <ThemedText style={styles.footerYear}>
              2026
            </ThemedText>
          </View>

        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  safeArea: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
  },

  scrollView: {
    flex: 1,
    width: '100%',
  },

  content: {
  flexGrow: 1,
  alignItems: 'center',
  paddingHorizontal: 24,
  paddingTop: 45,
  paddingBottom: 110,
  gap: 30,
},

  header: {
    width: '100%',
    alignItems: 'center',
    gap: 8,
  },

  logoContainer: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  eyebrow: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 3,
    color: COLORS.muted,
    textAlign: 'center',
  },

  title: {
    fontSize: 38,
    fontWeight: '800',
    letterSpacing: 3,
    color: COLORS.navy,
  },

  subtitle: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 4,
    color: COLORS.blue,
    textAlign: 'center',
  },

  divider: {
    width: 42,
    height: 3,
    borderRadius: 5,
    backgroundColor: COLORS.blue,
    marginTop: 16,
  },

  profileCard: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#142B4A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 18,
    elevation: 4,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },

  cardEyebrow: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    color: COLORS.muted,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.navy,
    marginTop: 6,
  },

  badge: {
    backgroundColor: '#EAF3FC',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },

  badgeText: {
    color: COLORS.blue,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },

  separator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 20,
  },

  profileRow: {
    paddingVertical: 15,
    gap: 8,
  },

  label: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.muted,
    letterSpacing: 0.5,
  },

  value: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    lineHeight: 22,
  },

  rowDivider: {
    height: 1,
    backgroundColor: '#F0F2F5',
  },

  footer: {
    alignItems: 'center',
    gap: 8,
    paddingTop: 4,
  },

  footerText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    color: COLORS.muted,
    textAlign: 'center',
  },

  footerYear: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.blue,
    letterSpacing: 2,
  },
});
