import { View, Text, Image, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { useState } from 'react';
import { CartDrawer } from './src/components/CartDrawer';
import { CategoryItem } from './src/components/CategoryItem';
import { ProductCard } from './src/components/ProductCard';
import { NavItem } from './src/components/NavItem';

export const App = () => {
  const [isCartVisible, setIsCartVisible] = useState(false);

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      {/* Status Bar Spacer */}
      <View className="h-12 bg-white" />

      {/* Header */}
      <View className="px-5 py-3 bg-white border-b border-gray-100 shadow-sm">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Text className="text-xl mr-2">🚲</Text>
            <Text className="text-base font-medium mr-2">61 Hopper street..</Text>
            <Text className="text-sm">▼</Text>
          </View>
          <Text className="text-2xl">🛒</Text>
        </View>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Promotional Slider */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4 py-5"
        >
          {/* Slider 1 - Main Offer */}
          <View className="w-[383px] h-[222px] rounded-xl bg-[#D7FFD4] mr-4 relative overflow-hidden">
            <Image
              source={{ uri: 'https://api.builder.io/api/v1/image/assets/TEMP/0785c828978ff915aaff227014ccab24ef68f0c8?width=464' }}
              className="absolute right-0 top-8 w-58 h-39"
              resizeMode="contain"
            />
            <View className="absolute left-6 top-16 z-10">
              <Text className="text-xl font-bold text-black mb-2">Up to 30% offer</Text>
              <Text className="text-[13px] font-semibold text-[#0CA201] mb-4">Enjoy our big offer</Text>
              <TouchableOpacity className="bg-[#0CA201] rounded px-3 py-2">
                <Text className="text-white font-semibold text-[13px]">Shop Now</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Slider 2 - First Buyers */}
          <View className="w-[277px] h-[178px] rounded-lg bg-[#0CA201] mr-4 relative overflow-hidden">
            <Image
              source={{ uri: 'https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=266' }}
              className="absolute right-0 top-0 w-32 h-46"
              resizeMode="contain"
            />
            <View className="absolute left-6 top-12 z-10">
              <Text className="text-sm font-bold text-white mb-1">Up to 25% offer</Text>
              <Text className="text-[9px] font-normal text-white mb-3">On first buyers</Text>
              <TouchableOpacity className="bg-white rounded px-3 py-1.5">
                <Text className="text-black text-sm">Shop Now</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Slider 3 - Same Day Delivery */}
          <View className="w-[358px] h-[222px] rounded-xl bg-[#FFDB24] relative overflow-hidden">
            <Image
              source={{ uri: 'https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=344' }}
              className="absolute right-0 top-2 w-43 h-49"
              resizeMode="contain"
            />
            <View className="absolute left-6 top-12 w-[141px] z-10">
              <Text className="text-xl font-bold text-black mb-1">Get Same day Deliver</Text>
              <Text className="text-xs font-normal text-black mb-4">On orders above $20</Text>
              <TouchableOpacity className="bg-white rounded px-4 py-2">
                <Text className="text-black text-sm">Shop Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-5 py-2"
        >
          <CategoryItem
            icon="https://api.builder.io/api/v1/image/assets/TEMP/9b350ee88b91ae359bbbb42aca183a31a8ed0677?width=86"
            label="Fruits"
          />
          <CategoryItem
            icon="https://api.builder.io/api/v1/image/assets/TEMP/bd480bc8d374506c2db98e9895d32b20c08742f4?width=90"
            label="Milk & egg"
          />
          <CategoryItem
            icon="https://api.builder.io/api/v1/image/assets/TEMP/ed381767beb419a42c052065fd9f4f6c90524590?width=109"
            label="Beverages"
          />
          <CategoryItem
            icon="https://api.builder.io/api/v1/image/assets/TEMP/345a7cb41c0883b42671fb5f5054f32542745f12?width=104"
            label="Laundry"
          />
          <CategoryItem
            icon="https://api.builder.io/api/v1/image/assets/TEMP/670cb03646d668f7b4a4368cb4bdbf45e710ef5a?width=104"
            label="Vegetables"
          />
        </ScrollView>

        {/* Fruits Section */}
        <View className="px-6 py-3 flex-row justify-between items-center">
          <Text className="text-base font-semibold text-black">Fruits</Text>
          <Text className="text-sm font-semibold text-[#0CA201]">See all</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4 pb-4"
        >
          <ProductCard
            image="https://api.builder.io/api/v1/image/assets/TEMP/88c4e272483904b9d755a5a73368144c90183cf0?width=294"
            name="Banana"
            rating="4.8 (287)"
            price="$3.99"
            showStar
          />
          <ProductCard
            image="https://api.builder.io/api/v1/image/assets/TEMP/8d19b4dfd926789f72828d93a98a49e62b171ef6?width=291"
            name="Pepper"
            rating="4.8 (287)"
            price="$2.99"
            showStar
          />
          <ProductCard
            image="https://api.builder.io/api/v1/image/assets/TEMP/94937105107be634af9dd66c3f6faff5b060e1e8?width=224"
            name="Orange"
            rating="4.8 (287)"
            price="$3.99"
            showStar
          />
        </ScrollView>

        {/* Detergent Section */}
        <View className="px-6 py-3 flex-row justify-between items-center">
          <Text className="text-base font-semibold text-black">Detergent</Text>
          <Text className="text-sm font-semibold text-[#0CA201]">See all</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4 pb-4"
        >
          <ProductCard
            image="https://api.builder.io/api/v1/image/assets/TEMP/1eb29cabf5432c96b9641ca4c0a5e5a52d86090f?width=228"
            name="Purex"
            rating="4.8 (287)"
            price="$5.29"
          />
          <ProductCard
            image="https://api.builder.io/api/v1/image/assets/TEMP/da1ce756f27f9073211c5696f84987c46d0ae710?width=228"
            name="Varnish"
            rating="4.8 (287)"
            price="$5.29"
          />
          <ProductCard
            image="https://api.builder.io/api/v1/image/assets/TEMP/fa9fc6924d2c1c2ed98104c6a158d27e679437db?width=218"
            name="Harpic"
            rating="4.8 (287)"
            price="$5.29"
          />
        </ScrollView>

        {/* Biscuit Section */}
        <View className="px-6 py-3 flex-row justify-between items-center">
          <Text className="text-base font-semibold text-black">Biscuit</Text>
          <Text className="text-sm font-semibold text-[#0CA201]">See all</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4 pb-28"
        >
          <ProductCard
            image="https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=294"
            name="Loacker"
            rating="4.8 (287)"
            price="$2.25"
          />
          <ProductCard
            image="https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=294"
            name="Biscoff"
            rating="4.8 (287)"
            price="$10.25"
          />
          <ProductCard
            image="https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=291"
            name="TUC"
            rating="4.8 (287)"
            price="$2.99"
          />
        </ScrollView>
      </ScrollView>

      {/* Floating Basket Button */}
      <View className="absolute bottom-28 left-3 right-3 z-10">
        <TouchableOpacity
          className="bg-[#0CA201]/80 rounded-lg p-4 flex-row items-center justify-between shadow-lg"
          onPress={() => setIsCartVisible(true)}
        >
          <View className="w-9 h-9 bg-[#F6F6F6] rounded-full border-2 border-white items-center justify-center">
            <Image
              source={{ uri: 'https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=59' }}
              className="w-7 h-6"
              resizeMode="contain"
            />
          </View>
          <View className="flex-1 items-end border-l border-white pl-4 ml-4">
            <Text className="text-white font-semibold text-base">View Basket</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Cart Drawer Modal */}
      <CartDrawer visible={isCartVisible} onClose={() => setIsCartVisible(false)} />

      {/* Bottom Navigation */}
      <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex-row px-5 pb-6 pt-3 shadow-lg">
        <NavItem icon="🏠" label="Home" active />
        <NavItem icon="❤️" label="Favourite" />
        <NavItem icon="🔍" label="Search" />
        <NavItem icon="👤" label="Profile" />
        <NavItem icon="☰" label="Menu" />
      </View>
    </View>
  );
}
