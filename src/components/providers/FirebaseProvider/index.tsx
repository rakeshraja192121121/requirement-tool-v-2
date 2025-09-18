"use client"
import React, { createContext, useContext, ReactNode, useState } from 'react';
import { remoteConfig, analytics, performance, logEvent, initRemoteConfig, auth, provider } from "@/components/firebase"
import { getValue } from 'firebase/remote-config';

interface FirebaseContextProps {
    remoteConfig: typeof remoteConfig;
    analytics: typeof analytics;
    performance: typeof performance;
    logEvent: typeof logEvent;
    fetchConfig: (key: string) => Promise<void>;
    configValue: string | null;
    auth: typeof auth;
    provider: typeof provider;
}

const FirebaseContext = createContext<FirebaseContextProps | undefined>(undefined);

export const FirebaseProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [configValue, setConfigValue] = useState<string | null>(null);

    const fetchConfig = async (key: string) => {
        try {
            await initRemoteConfig();
            const value = getValue(remoteConfig, key).asString();
            if (value) {
                setConfigValue(value);
            }
        } catch (error) {
            console.error('Error fetching remote config:', error);
            setConfigValue(null);
        }
    };

    return (
        <FirebaseContext.Provider value={{ remoteConfig, analytics, performance, logEvent, fetchConfig, configValue, auth, provider }}>
            {children}
        </FirebaseContext.Provider>
    );
}

export const useFirebaseServices = () => {
    const context = useContext(FirebaseContext);
    if (!context) {
        throw new Error('useFirebaseServices must be used within a FirebaseProvider');
    }
    return context;
}