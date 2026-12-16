import { Stack } from 'expo-router';
import { Pressable, Text } from 'react-native';
import { useOpenDrawer } from '../../../drawer';
export default function Layout() {
 const open = useOpenDrawer();
 return <Stack screenOptions={{ title: 'Synthetic tab', headerRight: () => <Pressable onPress={open} accessibilityLabel="Open drawer"><Text>Menu</Text></Pressable> }} />;
}
