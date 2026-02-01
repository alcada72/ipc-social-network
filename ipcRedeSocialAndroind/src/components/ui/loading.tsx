import React from 'react'
import { ActivityIndicator, View } from 'react-native'

export default function Loading() {
  return (
    <View style={{alignSelf:"center"}}>
     <ActivityIndicator size={"small"} color="#007bff" />
    </View>
  )
}