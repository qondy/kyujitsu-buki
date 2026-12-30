import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// NOTE: Firebase の Web 設定は秘匿情報ではなく、実質的な防御は firestore.rules 側で行う。
// （他のミニアプリと同様に、この値はコミットして良い）
const firebaseConfig = {
  apiKey: 'AIzaSyBv0sn-WCkbtCBAfXws_TvW2LwhltoIOtI',
  authDomain: 'kyujitsu-buki.firebaseapp.com',
  projectId: 'kyujitsu-buki',
  storageBucket: 'kyujitsu-buki.firebasestorage.app',
  messagingSenderId: '1068883026607',
  appId: '1:1068883026607:web:656a42d49fc734ff44aa5a',
};

export const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
