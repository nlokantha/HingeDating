import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ScreenWrapper from '@/components/ui/ScreenWrapper'
import { wp } from '@/utils/common'


const Login = () => {
  return (
    <ScreenWrapper>
      <View style = {styles.container}>
        <Text>Login</Text>
      </View>
    </ScreenWrapper>
  )
}

export default Login

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp(4),
  }
})