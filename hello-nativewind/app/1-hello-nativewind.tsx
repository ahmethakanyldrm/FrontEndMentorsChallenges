import { View, Text, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import Button from '@/components/Button';

const Index = () => {
  const url = 'https://images.unsplash.com/photo-1506746652169-1b2d27c2d448?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  return (
    <View>
      {/* <TouchableOpacity className="m-4 rounded-xl bg-blue-500 p-4">
        <Text className="text-center text-2xl text-white">Click Me</Text>
      </TouchableOpacity>

      <TouchableOpacity className="m-4 rounded-xl bg-red-500 p-4">
        <Text className="text-center text-2xl text-white">Click Me</Text>
      </TouchableOpacity>

      <TouchableOpacity className="m-4 rounded-xl bg-green-500 p-4">
        <Text className="text-center text-2xl text-white">Click Me</Text>
      </TouchableOpacity> */}

      <Button title="Bana Tıkla" variant="success" />

      <Image source={require('../assets/adaptive-icon.png')} className="h-24 w-24" />
      <Image
        source={{
          uri: url,
        }}
        className="h-24 w-24"
        resizeMode="cover"
      />

      <Image
        source={{
          uri: url,
        }}
        className="h-24 w-24"
        resizeMode="contain"
      />

      <Image
        source={{
          uri: url,
        }}
        className="h-24 w-24"
        resizeMode="repeat"
      />

      <Image
        source={{
          uri: url,
        }}
        className="h-24 w-24"
        resizeMode="stretch"
      />
    </View>
  );
};

export default Index;
