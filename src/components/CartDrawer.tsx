import { View, Text, ScrollView, TouchableOpacity, Image, Modal, TouchableWithoutFeedback, Animated } from 'react-native';
import { FC, useEffect, useRef, useState } from 'react';

type TCartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

type TProps = {
  visible: boolean;
  onClose: () => void;
}

export const CartDrawer: FC<TProps> = ({ visible, onClose }) => {
  const [cartItems, setCartItems] = useState<TCartItem[]>([
    {
      id: '1',
      name: '4 Bunch of banana',
      price: 2.45,
      quantity: 1,
      image: 'https://api.builder.io/api/v1/image/assets/TEMP/b4e2d5422269d4fb19db8f839e867e43b166be4c?width=110',
    },
    {
      id: '2',
      name: '4 Bunch of banana',
      price: 2.45,
      quantity: 1,
      image: 'https://api.builder.io/api/v1/image/assets/TEMP/38a5bbe31da48ddfd419ed3f6f3fc176248a2c41?width=110',
    },
    {
      id: '3',
      name: '4 Bunch of banana',
      price: 2.45,
      quantity: 1,
      image: 'https://api.builder.io/api/v1/image/assets/TEMP/f9449cb57d36a73459e0677e3e8f3e7f1acffdfa?width=110',
    },
    {
      id: '4',
      name: '4 Bunch of banana',
      price: 2.45,
      quantity: 1,
      image: 'https://api.builder.io/api/v1/image/assets/TEMP/3c61a85f282b8734fb058d1c43f840df3bc4ca0e?width=110',
    },
    {
      id: '5',
      name: '4 Bunch of banana',
      price: 2.45,
      quantity: 2,
      image: 'https://api.builder.io/api/v1/image/assets/TEMP/0b4580fd2eb12ceacb7a040b980f2c1b5e1b4115?width=112',
    },
  ]);

  const incrementQuantity = (id: string) => {
    setCartItems(items =>
      items.map(item => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    );
  };

  const decrementQuantity = (id: string) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const deliveryThreshold = 35;
  const amountUntilFreeDelivery = Math.max(0, deliveryThreshold - totalPrice);
  const progressPercentage = Math.min(100, (totalPrice / deliveryThreshold) * 100);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Animate overlay fade in/out
  useEffect(() => {
    if (visible) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View
          className="flex-1 bg-black/40"
          style={{
            opacity: fadeAnim,
          }}
        />
      </TouchableWithoutFeedback>
      <View className="absolute bottom-0 w-full h-3/4 flex-1 justify-end bg-white rounded-t-lg shadow-2xl">
        {/* Handle Indicator */}
        <View className="items-center pt-2 pb-4">
          <View className="w-12 h-1 bg-gray-300 rounded-full" />
        </View>

        {/* Cart Items */}
        <View className="px-4 flex-1">
          {/* Product Thumbnails */}
          <View className="flex-row gap-3 mb-6">
            {cartItems.slice(0, 5).map(item => (
              <View
                key={item.id}
                className="w-16 h-16 bg-[#F6F6F6] rounded-lg border-4 border-white items-center justify-center"
              >
                <Image
                  source={{ uri: item.image }}
                  className="w-14 h-11"
                  resizeMode="contain"
                />
              </View>
            ))}
          </View>

          {/* Delivery Progress */}
          <View className="mb-6">
            <Text className="text-center text-[15px] text-black mb-4">
              You are <Text className="font-bold">${amountUntilFreeDelivery.toFixed(2)}</Text> away
              from free delivery
            </Text>
            <View className="h-1.5 bg-[#ECECEC] rounded-full overflow-hidden">
              <View
                className="h-full bg-[#0CA201] rounded-full"
                style={{ width: `${progressPercentage}%` }}
              />
            </View>
          </View>

          {/* Cart Items List */}
          <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
            {cartItems.map(item => (
              <View key={item.id} className="flex-row justify-between items-center mb-14">
                <View className="flex-1">
                  <Text className="text-base font-semibold text-black mb-1.5">{item.name}</Text>
                  <Text className="text-sm font-semibold text-[#726C6C]">
                    ${item.price.toFixed(2)}
                  </Text>
                </View>

                <View className="flex-row items-center bg-white rounded-full border border-[#F6F6F6] shadow-sm px-2 py-2 gap-2.5">
                  {item.quantity === 1 ? (
                    <TouchableOpacity onPress={() => removeItem(item.id)} className="p-1">
                      <Svg width={18} height={18} viewBox="0 0 18 18" fill="none">
                        <Path
                          d="M2.25 4.5H3.75H15.75"
                          stroke="black"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <Path
                          d="M14.25 4.5V15C14.25 15.3978 14.092 15.7794 13.8107 16.0607C13.5294 16.342 13.1478 16.5 12.75 16.5H5.25C4.85218 16.5 4.47064 16.342 4.18934 16.0607C3.90804 15.7794 3.75 15.3978 3.75 15V4.5M6 4.5V3C6 2.60218 6.15804 2.22064 6.43934 1.93934C6.72064 1.65804 7.10218 1.5 7.5 1.5H10.5C10.8978 1.5 11.2794 1.65804 11.5607 1.93934C11.842 2.22064 12 2.60218 12 3V4.5"
                          stroke="black"
                          strokeWidth={1.3}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <Path
                          d="M7.5 8.25V12.75M10.5 8.25V12.75"
                          stroke="black"
                          strokeWidth={1.3}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity onPress={() => decrementQuantity(item.id)} className="p-1">
                      <Svg width={18} height={18} viewBox="0 0 18 18" fill="none">
                        <Path
                          d="M3.75 9H14.25"
                          stroke="black"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </Svg>
                    </TouchableOpacity>
                  )}

                  <Text className="text-sm font-semibold text-black min-w-[12px] text-center">
                    {item.quantity}
                  </Text>

                  <TouchableOpacity onPress={() => incrementQuantity(item.id)} className="p-1">
                    <Svg width={18} height={18} viewBox="0 0 18 18" fill="none">
                      <Path
                        d="M9 3.75V14.25M3.75 9H14.25"
                        stroke="black"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Go to Cart Button */}
        <View className="px-4 pb-6 pt-3">
          <TouchableOpacity className="bg-[#0CA201] rounded-lg py-4 flex-row items-center justify-center gap-1.5">
            <Text className="text-white text-base font-semibold">
              Go to Cart (${totalPrice.toFixed(2)})
            </Text>
            <View className="relative">
              <Svg width={18} height={19} viewBox="0 0 21 20" fill="none">
                <Path
                  d="M17.7979 7.566H3.20186C2.90653 7.56662 2.61514 7.63384 2.34937 7.76265C2.08361 7.89146 1.85032 8.07856 1.66686 8.31C1.48463 8.54116 1.35727 8.81068 1.29439 9.09824C1.23151 9.3858 1.23475 9.68388 1.30386 9.97L2.86886 16.378C3.09504 17.2038 3.58709 17.932 4.26886 18.45C4.95086 18.969 5.78586 19.25 6.64486 19.25H14.3529C15.2119 19.25 16.0469 18.969 16.7289 18.45C17.4106 17.932 17.9027 17.2038 18.1289 16.378L19.6939 9.971C19.7992 9.53905 19.753 9.08403 19.5629 8.68209C19.3729 8.28015 19.0505 7.95568 18.6499 7.763C18.3837 7.63385 18.0917 7.5665 17.7959 7.566M6.58686 11.46V15.355M10.4999 11.46V15.355M14.4129 11.46V15.355M17.3479 7.566C17.3475 6.67005 17.1701 5.78299 16.8259 4.95582C16.4816 4.12864 15.9773 3.37765 15.3419 2.746C14.0551 1.46687 12.3142 0.749239 10.4999 0.750001C8.6855 0.749239 6.94463 1.46687 5.65786 2.746C5.02263 3.37773 4.51848 4.12876 4.1744 4.95593C3.83032 5.7831 3.65308 6.67012 3.65286 7.566"
                  stroke="white"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
              <View className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#FF0019] rounded-full items-center justify-center border border-[#0CA201]">
                <Text className="text-white text-[10px] font-semibold">{totalItems}</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

// SVG Components
function Svg({ children, ...props }: any) {
  const { Svg: RNSvg } = require('react-native-svg');
  return <RNSvg {...props}>{children}</RNSvg>;
}

function Path(props: any) {
  const { Path: RNPath } = require('react-native-svg');
  return <RNPath {...props} />;
}
