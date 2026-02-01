import { View } from "react-native";

export function TweetItemSkeleton()  {
  return (
    <View className="flex-1 w-full flex gap-2 p-6 border-b border-gray-700 animate-pulse">
      <View className="flex flex-col items-center gap-3 justify-between">
        <View className="size-12 rounded-full bg-gray-600"></View>
        <View className="h-[85%] border-[1px] border-gray-700 rounded-full"></View>
      </View>
      <View className="flex-1 space-y-3">
        <View className="flex flex-wrap items-center gap-x-3">
          <View className="h-5 w-32 bg-gray-600 rounded"></View>
          <View className="h-3 w-24 bg-gray-500 rounded"></View>
        </View>
        <View className="py-4">
          <View className="h-5 w-full bg-gray-600 rounded mb-2"></View>
          <View className="h-5 w-3/4 bg-gray-600 rounded"></View>
        </View>
        <View className="w-full">
          <View className="w-full h-52 bg-gray-700 rounded-2xl"></View>
        </View>
        <View className="flex justify-between items-center w-full mt-6 text-gray-500">
          <View className="flex-1">
            <View className="inline-flex items-center gap-1">
              <View className="size-6 bg-gray-500 rounded"></View>
              <View className="h-4 w-6 bg-gray-600 rounded"></View>
            </View>
          </View>
          <View className="flex-1">
            <View className="inline-flex items-center gap-1">
              <View className="size-6 bg-gray-500 rounded"></View>
              <View className="h-4 w-6 bg-gray-600 rounded"></View>
            </View>
          </View>
          <View className="flex-1">
            <View className="inline-flex items-center gap-1">
              <View className="size-6 bg-gray-500 rounded"></View>
              <View className="h-4 w-6 bg-gray-600 rounded"></View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};
