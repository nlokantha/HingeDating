import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ScreenWrapper } from '@/components/ui/screenWrapper'
import { typography } from '@/theme/typography'
import { useAppTheme } from '@/theme/theme-provider'
import { Button } from '@/components/ui/button'
import { useRouter } from 'expo-router'

const WelcomeScreen = () => {
  const {colors} = useAppTheme()
  const router = useRouter()
  return (
    <ScreenWrapper scroll={false} >
    <View>
      <Text style={[styles.title, {color: colors.text}]}>Hinge</Text>
      <Text style={[styles.subTitle, {color: colors.text}]}>Designed to be deleted</Text>
    </View>
    <View style={{gap:10, marginTop: 20}}>
      <Button label='Get Started' onPress={() => router.push('/(auth)/signup')} />
      <Button label='Log In' variant='ghost' onPress={() => router.push('/(auth)/login')} /> 
    </View>
    </ScreenWrapper>
  )
}

export default WelcomeScreen

const styles = StyleSheet.create({
  title: {
    fontSize: typography.hero,
    fontFamily:"SFRounded-Bold",
  },
  subTitle: {
    fontSize: typography.subtitle,
    fontFamily:"SFRounded-Medium"
  }
})