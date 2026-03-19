import { createNativeStackNavigator } from "@react-navigation/native-stack";
import * as React from "react";
import HideHeaderStack from "src/components/layout/HideHeaderStack";
import OnboardingScreen from "src/features/auth/onboarding/onboarding.view";
import SplashScreen from "src/features/auth/splash/splash.view";
import {
  AuthStackScreenKey,
  NavigationStackKey,
} from "src/navigation/enum/NavigationKey";


const Stack = createNativeStackNavigator();

const AuthStack = () => (
  <HideHeaderStack initialRouteName={AuthStackScreenKey.SplashScreen}>
    <Stack.Screen
      name={AuthStackScreenKey.SplashScreen}
      component={SplashScreen}
    />
    <Stack.Screen
      name={AuthStackScreenKey.OnboardingScreen}
      component={OnboardingScreen}
      options={{
        animation: "fade",
      }}
    />
  </HideHeaderStack>
);
export default AuthStack;