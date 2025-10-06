import React, { FC } from 'react';
import { View, Text, Image } from 'react-native';

type TProps = {
  icon: string;
  label: string;
};

export const CategoryItem: FC<TProps> = ({ icon, label }) => {
  return (
    <View className="w-[70px] items-center mr-5">
      <View className="w-[70px] h-[70px] bg-[#F6F6F6] rounded-full items-center justify-center mb-4">
        <Image source={{ uri: icon }} className="w-[43px] h-[43px]" resizeMode="contain" />
      </View>
      <Text className="text-xs font-semibold text-[#5A5555] text-center">{label}</Text>
    </View>
  );
}
