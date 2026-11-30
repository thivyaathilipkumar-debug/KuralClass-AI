
import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  TabTriggerSlotProps,
  TabListProps,
} from 'expo-router/ui';

import { Pressable, View, StyleSheet } from 'react-native';
import { COLORS } from '@/constants/theme';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ flex: 1 }} />

      <TabList asChild>
        <View style={styles.tabList}>
          <TabTrigger name="home" href="/" asChild>
            <TabButton>Home</TabButton>
          </TabTrigger>

          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton>Explore</TabButton>
          </TabTrigger>
        </View>
      </TabList>
    </Tabs>
  );
}

export function TabButton({
  children,
  isFocused,
  ...props
}: TabTriggerSlotProps) {
  const { ref, ...buttonProps } = props;

  return (
    <Pressable
      {...buttonProps}
      style={({ pressed }) => [
        styles.button,
        isFocused && styles.activeButton,
        pressed && styles.pressed,
      ]}
    >
      {children}
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  return <View {...props} style={styles.tabList} />;
}

const styles = StyleSheet.create({
  tabList: {
    position: 'absolute',
    bottom: 15,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    padding: 12,
    backgroundColor: COLORS.white,
  },

  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },

  activeButton: {
    backgroundColor: '#CCFBF1',
  },

  pressed: {
    opacity: 0.7,
  },
});
