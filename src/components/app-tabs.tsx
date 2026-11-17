
import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

export default function AppTabs() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundElement}
      labelStyle={{
        selected: { color: colors.text },
      }}
    >
      {/* HOME */}
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/house-solid.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      {/* DATA MAHASISWA */}
      <NativeTabs.Trigger name="datamahasiswa">
        <NativeTabs.Trigger.Label>Data Mahasiswa</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/users-solid.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      {/* TAMBAH DATA */}
      <NativeTabs.Trigger name="tambahdata">
        <NativeTabs.Trigger.Label>Tambah Data</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/plus-solid.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
