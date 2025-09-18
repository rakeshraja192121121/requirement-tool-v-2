import { FirebaseApp, initializeApp } from "firebase/app";
import {
  getAnalytics,
  logEvent as logEventFn,
  Analytics,
} from "firebase/analytics";
import {
  getRemoteConfig,
  fetchAndActivate,
  RemoteConfig,
} from "firebase/remote-config";
import { getPerformance, FirebasePerformance } from "firebase/performance";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { firebaseConfig } from "@/config";
let app: FirebaseApp;
try {
  app = initializeApp(firebaseConfig);
} catch (error) {
  console.log("error", error);
  throw new Error("Firebase app initialization failed");
}
let analytics: Analytics;
if (typeof window !== "undefined") {
  try {
    analytics = getAnalytics(app);
    logEventFn(analytics, "notification_received");
  } catch (error) {
    console.log("error", error);
    throw new Error("Firebase analytics initialization failed");
  }
}
const remoteConfig: RemoteConfig = getRemoteConfig(app);
remoteConfig.settings = {
  minimumFetchIntervalMillis: 3600000,
  fetchTimeoutMillis: 60000,
};
const initRemoteConfig = async () => {
  try {
    await fetchAndActivate(remoteConfig);
  } catch (error) {
    console.log("error", error);
    throw new Error("Firebase remote config initialization failed");
  }
};
const logEvent = (
  analyticsInstance: Analytics | null,
  eventName: string,
  eventParams?: { [key: string]: any }
) => {
  if (analyticsInstance) {
    logEventFn(analyticsInstance, eventName, eventParams);
  } else {
    console.log("Firebase analytics is not initialized");
  }
};
let performance: FirebasePerformance | null = null;
if (typeof window !== "undefined") {
  try {
    performance = getPerformance(app);
  } catch (error) {
    console.log("error", error);
    throw new Error("Firebase performance initialization failed");
  }
}
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export {
  analytics,
  logEvent,
  initRemoteConfig,
  remoteConfig,
  performance,
  auth,
  provider,
};
