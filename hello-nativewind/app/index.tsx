import { View, Text, Image } from 'react-native';
import React from 'react';
import Feather from '@expo/vector-icons/Feather';

const index = () => {
  return (
    <View className="flex-1 items-center justify-center bg-blue-100">
      {/* Card Component */}
      <View className="w-64 rounded-xl bg-white p-4 shadow-sm">
        {/* QR Container */}
        <View className="items-center justify-center rounded-xl bg-blue-500 p-8">
          <Image source={require('../assets/qr.png')} className="h-36 w-36" />
        </View>
        <Text className="text-lg font-semibold">
          Improve your front end skills by building projects
        </Text>

        <Text className="text-md mt-2 text-center text-gray-600">
          Scan the QR code to visit Frontend Mentor and take your coding skills to the next level
        </Text>
      </View>

      {/* <Image
        source={{
          uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJYBBYODdkWOcZ3yefdy8sulRQ_mbHZiZKCA&s',
        }}
        className="h-24 w-24"
      /> */}
    </View>
  );
};

export default index;
