import { View, Text } from 'react-native'
import React from 'react'
import Feather from '@expo/vector-icons/Feather';

const index = () => {
  return (
    <View className='m-4 bg-orange-500 self-center p-16 rounded-full items-center justify-center'>
      <Feather name="alert-triangle" size={96} color={"#7c2d12"}/>
    </View>
  );
}

export default index