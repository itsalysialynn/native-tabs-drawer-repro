import { usePathname, useRouter } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';
import { useEffect, useState, type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Drawer, useDrawerProgress } from 'react-native-drawer-layout';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { DrawerContext } from '../../drawer';

function RoundedPage({ children }: { children: ReactNode }) {
  const progress = useDrawerProgress();
  const style = useAnimatedStyle(() => ({ borderRadius: 40 * progress.value }));
  return <Animated.View style={[{ flex: 1, backgroundColor: 'white', overflow: 'hidden' }, style]}>{children}</Animated.View>;
}

export default function TabsLayout() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => setOpen(false), [pathname]);
  const select = (route: '/one' | '/two') => {
    setOpen(false);
    router.navigate(route);
  };
  return (
    <DrawerContext.Provider value={() => setOpen(true)}>
      <Drawer open={open} onOpen={() => setOpen(true)} onClose={() => setOpen(false)}
        drawerType="back" drawerPosition="left"
        drawerStyle={{ width: '79%', backgroundColor: '#eeece9' }}
        overlayStyle={{ backgroundColor: 'transparent' }}
        renderDrawerContent={() => <View style={{ flex: 1, padding: 24, paddingTop: 80 }}>
          <Text style={{ fontSize: 24, marginBottom: 24 }}>Drawer reproduction</Text>
          {(['one', 'two'] as const).map(name => <Pressable key={name} onPress={() => select(`/${name}`)} style={{ padding: 20 }}><Text style={{ fontSize: 20 }}>{name}</Text></Pressable>)}
        </View>}>
        <RoundedPage>
          <NativeTabs hidden={process.env.EXPO_PUBLIC_HIDE_TAB_BAR_WITH_DRAWER === '1' && open}>
            <NativeTabs.Trigger name="one"><NativeTabs.Trigger.Icon sf="house" /><NativeTabs.Trigger.Label>One</NativeTabs.Trigger.Label></NativeTabs.Trigger>
            <NativeTabs.Trigger name="two"><NativeTabs.Trigger.Icon sf="book" /><NativeTabs.Trigger.Label>Two</NativeTabs.Trigger.Label></NativeTabs.Trigger>
          </NativeTabs>
        </RoundedPage>
      </Drawer>
    </DrawerContext.Provider>
  );
}
