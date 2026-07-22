import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // Must match the Android package name
  appId: 'com.filterpro.maintenance',
  appName: 'FilterPro',

  // Vite build output directory
  webDir: 'dist',

  // ─── Server ───────────────────────────────────────────────────────────
  // During development with Capacitor Live Reload:
  // server: { url: 'http://192.168.x.x:3000', cleartext: true }
  // Comment this out for production builds

  // ─── Plugins ──────────────────────────────────────────────────────────
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      
      launchAutoHide: true,
      backgroundColor: '#2563EB',
      androidSplashResourceName: 'splash',
      showSpinner: false,
    },
    LocalNotifications: {
      smallIcon: 'ic_stat_icon_config_sample',
      iconColor: '#2563EB',
      sound: 'beep.wav',
    },
    StatusBar: {
      style: 'DEFAULT',
      backgroundColor: '#ffffff',
    },
  },

  // ─── Android specific ─────────────────────────────────────────────────
  android: {
    // Allow cleartext in debug builds
    allowMixedContent: false,
    // Keyboard behavior
    adjustResize: true,
  },
};

export default config;
