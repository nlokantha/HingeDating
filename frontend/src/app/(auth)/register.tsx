import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ScreenWrapper from '@/components/ui/ScreenWrapper'
import { wp } from '@/utils/common'


const Register = () => {
  return (
    <ScreenWrapper>
      <View style = {styles.container}>
        <Text>Register</Text>
      </View>
    </ScreenWrapper>
  )
}

export default Register

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp(4),
  }
})