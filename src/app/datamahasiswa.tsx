
import {SectionList,StatusBar,StyleSheet,Text,View,} from 'react-native';
import {SafeAreaProvider,SafeAreaView,} from 'react-native-safe-area-context';

import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';

const DATA = [
  {
    title: 'Asisten',
    data: ['Asbil', 'Budi', 'Charlie', 'David'],
  },
  {
    title: 'Mahasiswa Kelas A',
    data: ['Cindy', 'Dina', 'Evi', 'Kiko'],
  },
  {
    title: 'Mahasiswa Kelas B',
    data: ['Dono', 'Kasino', 'Indro', 'Toto'],
  },
];

const App = () => (
  <SafeAreaProvider>
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.heading}>
        <Text style={styles.headingTitle}>Data Mahasiswa</Text>
        <Text style={styles.headingSubtitle}>
          Daftar Asisten dan Mahasiswa PGPBL 2026
        </Text>
      </View>

      <SectionList
        sections={DATA}
        keyExtractor={(item, index) => item + index}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={styles.iconContainer}>
              <FontAwesome6
                name="user"
                size={16}
                color="#3978B9"
              />
            </View>

            <Text style={styles.itemText}>{item}</Text>
          </View>
        )}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.header}>{title}</Text>
        )}
      />
    </SafeAreaView>
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: StatusBar.currentHeight,
    paddingHorizontal: 20,
  },

  heading: {
    paddingTop: 20,
    paddingBottom: 20,
  },

  headingTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#142B4A',
  },

  headingSubtitle: {
    fontSize: 13,
    color: '#8290A3',
    marginTop: 6,
  },

  listContent: {
    paddingBottom: 30,
  },

  header: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3978B9',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    letterSpacing: 0.5,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
    padding: 16,
    marginBottom: 9,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5EAF0',
  },

  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#EAF3FC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  itemText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#26384D',
  },
});

export default App;
