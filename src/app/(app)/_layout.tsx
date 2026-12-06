import { Redirect, Stack, usePathname } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { getToken } from "@/utils/tokenStorage";

export default function AppLayout(){
    const pathname = usePathname();
    const [checking, setChecking] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(()=>{
        let active = true;
        setChecking(true);
        (async () => {
            const token = await getToken();
            if (active) {
                setIsLoggedIn(!!token);
                setChecking(false);
            }
        })();
        return () => {
            active = false;
        };
    }, [pathname]);

    if (checking){
        return(
            <View style={{flex: 1, justifyContent: 'center'}}>
                <ActivityIndicator size="large"/>
            </View>
        );
    }

    if (!isLoggedIn){
        return <Redirect href="/(auth)/login" />
    }

    return (
        <Stack>
            <Stack.Screen name="home" options={{title:'Tarjeta'}}/>
            <Stack.Screen name="details" options={{title: 'Details'}}/>
            <Stack.Screen name="form" options={{title: 'Formulario'}}/>
        </Stack>
    )
}