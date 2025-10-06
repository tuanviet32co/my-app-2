import React, { FC } from 'react';
import { TouchableOpacity, View, Text } from 'react-native';

type TProps = {
  icon: string;
  label: string;
  active?: boolean;
};

export const NavItem: FC<TProps> = ({ icon, label, active = false }) => {
  return (
    <TouchableOpacity className="flex-1 items-center">
      {active && <View className="absolute top-0 left-0 right-0 h-1 bg-[#0CA201]" />}
      <View className="pt-2 pb-1">
        <Text className="text-xl mb-2">{icon}</Text>
        <Text className={`text-[10px] ${active ? 'font-semibold text-[#0CA201]' : 'font-normal text-black'}`}>
          {label}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
