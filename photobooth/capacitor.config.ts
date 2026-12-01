import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.my4cut.app",
  appName: "MY4CUT",
  webDir: "dist",
  ios: {
    contentInset: "never",
    backgroundColor: "#ffffff",
    allowsLinkPreview: false,
  },
};

export default config;
