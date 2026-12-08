import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sauce Labs",
  description: "跨设备的网页与移动应用云端测试",
  auth: {
    api_key: {
      label: "访问密钥",
      placeholder: "SAUCE_ACCESS_KEY",
      description:
        "用作 HTTP Basic 密码的 Sauce Labs 访问密钥。请从用户设置中复制：https://app.saucelabs.com/user-settings",
    },
  },
};
