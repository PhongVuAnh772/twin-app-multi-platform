import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';
import { Platform } from 'react-native';
import HideHeaderStack from 'src/components/layout/HideHeaderStack';
import { NavigationStackKey } from './enum/NavigationKey';
import { navigationRef } from './stacks/types/RootParamListType';
import AuthStack from './stacks/auth';
const Stack = createNativeStackNavigator();


const linking = Platform.select({
    ios: {
        prefixes: [''],
        config: {
            screens: {
                Home: NavigationStackKey.HomeStack,
            },
        },
    },
    android: {
        prefixes: [''],
        config: {
            screens: {
                Home: NavigationStackKey.HomeStack,
            },
        },
    },
});

const AppNavigator = () => {
    return (
        <NavigationContainer ref={navigationRef} linking={linking}>
                <HideHeaderStack
                    initialRouteName={NavigationStackKey.AuthStack}>
                    <Stack.Screen
                        name={NavigationStackKey.AuthStack}
                        component={AuthStack}
                    />
                    {/* <Stack.Screen
                        name={NavigationStackKey.HomeStack}
                        component={HomeStack}
                        options={{
                            animation: 'fade',
                            gestureEnabled: false,
                        }}
                    /> */}
                </HideHeaderStack>
        </NavigationContainer>
    );
};

export default AppNavigator;