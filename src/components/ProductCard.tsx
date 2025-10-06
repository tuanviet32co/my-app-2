import React, { FC } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

type TProps = {
  image: string;
  name: string;
  rating: string;
  price: string;
  showStar?: boolean;
};

export const ProductCard: FC<TProps> = ({
  image,
  name,
  rating,
  price,
  showStar = false,
}) => {
  return (
    <View className="w-[170px] bg-white rounded-2xl p-1 mr-3 relative">
      <View className="bg-[#F6F6F6] rounded-xl h-[147px] items-center justify-center mb-3 relative">
        <Image source={{ uri: image }} className="w-[120px] h-[120px]" resizeMode="contain" />
        <View className="absolute right-3 bottom-3">
          <TouchableOpacity className="w-9 h-9 bg-white border border-gray-200 rounded-full items-center justify-center shadow-md">
            <Text className="font-semibold text-sm text-black">+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View className="px-2 pb-2">
        <Text className="text-base font-semibold text-black mb-2">{name}</Text>
        <View className="flex-row items-center mb-2">
          {showStar && <Text className="text-base mr-2">⭐</Text>}
          <Text className="text-sm text-black">{rating}</Text>
        </View>
        <Text className="text-base font-semibold text-black">{price}</Text>
      </View>
    </View>
  );
}
