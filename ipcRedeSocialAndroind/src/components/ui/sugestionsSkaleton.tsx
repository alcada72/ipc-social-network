import React from 'react';
import { View } from 'react-native';

export const SugestionsItemSkeleton = () => {
  return (
    <View className="animate-pulse items-center  flex flex-row">
      <View className="size-10 mr-2 rounded-full bg-gray-600"></View>
      <View className="flex-1 overflow-hidden  flex flex-col gap-1">
        <View className="bg-gray-600 w-3/4 h-4"></View>
        <View className="bg-gray-600 w-1/4 h-4"></View>
      </View>
    </View>
  );
};
