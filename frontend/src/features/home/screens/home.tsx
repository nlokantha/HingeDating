import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ScreenWrapper } from '@/components/ui/screenWrapper'

const HomeScreen = () => {
  return (
    <ScreenWrapper scroll={false} >

    <View>
      <Text>HomeScreen</Text>
    </View>
    </ScreenWrapper>
  )
}

export default HomeScreen

const styles = StyleSheet.create({})