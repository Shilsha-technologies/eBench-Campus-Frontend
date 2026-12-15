import { writeFile } from "node:fs/promises";

const config = {
  apiKey: process.env.VITE_API_KEY,
  authDomain: process.env.VITE_AUTH_DOMAIN,
  projectId: process.env.VITE_PROJECT_ID,
  storageBucket: process.env.VITE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_API_ID,
  measurementId: process.env.VITE_MEASUREMENT_ID || undefined,
};

const requiredValues = Object.entries(config).filter(
  ([key, value]) => key !== "measurementId" && !value
);
if (requiredValues.length) {
  throw new Error(
    `Missing Firebase frontend configuration: ${requiredValues
      .map(([key]) => key)
      .join(", ")}`
  );
}

const worker = `importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

firebase.initializeApp(${JSON.stringify(config)});

const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
  const title = payload?.notification?.title;
  const options = {
    body: payload?.notification?.body,
    icon: "/campus/firebase-logo.png",
  };
  self.registration.showNotification(title, options);
});
`;

await writeFile(new URL("../dist/firebase-messaging-sw.js", import.meta.url), worker);
