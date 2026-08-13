import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ScreenWrapper } from '@/components/ui/screenWrapper'

const ProfileScreen = () => {
  return (
    <ScreenWrapper scroll={false}>
    <View>
      <Text>ProfileScreen</Text>
    </View>
    </ScreenWrapper>
  )
}

export default ProfileScreen

const styles = StyleSheet.create({})