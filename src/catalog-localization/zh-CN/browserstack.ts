import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BrowserStack",
  description: "跨浏览器与移动设备的云端应用测试",
  auth: {
    api_key: {
      label: "访问密钥",
      placeholder: "BROWSERSTACK_ACCESS_KEY",
      description:
        "BrowserStack 访问密钥，用作 HTTP Basic Auth 密码。从 BrowserStack Account > Settings > Access Keys 复制：https://www.browserstack.com/accounts/settings。",
    },
  },
};
