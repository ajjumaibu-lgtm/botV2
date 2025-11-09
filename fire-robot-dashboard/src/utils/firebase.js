import { initializeApp } from 'firebase/app';
import { getDatabase, ref, onValue, set, push } from 'firebase/database';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);

export const dbRefs = {
  robotStatus: ref(database, 'robot/status_info'),
  commands: ref(database, 'robot/commands'),
  notifications: ref(database, 'notifications')
};

export const sendCommand = async (command) => {
  try {
    await set(dbRefs.commands, command);
    await push(dbRefs.notifications, {
      type: 'COMMAND_SENT',
      message: `Command sent: ${command}`,
      timestamp: Date.now(),
      robotId: 'FireBot_001'
    });
    return { success: true };
  } catch (error) {
    console.error('Error sending command:', error);
    return { success: false, error };
  }
};

export const subscribeToRobotData = (callback) => {
  const unsub = onValue(dbRefs.robotStatus, (snapshot) => callback(snapshot.val()));
  return unsub;
};

export const subscribeToNotifications = (callback) => {
  const unsub = onValue(dbRefs.notifications, (snapshot) => {
    const data = snapshot.val();
    const notifications = data ? Object.values(data).sort((a,b)=>b.timestamp-a.timestamp).slice(0,10) : [];
    callback(notifications);
  });
  return unsub;
};
