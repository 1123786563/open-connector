import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Pushsafer",
  description: "向设备及分组发送可定制推送通知",
  auth: {
    api_key: {
      label: "私钥",
      placeholder: "YOUR_PRIVATE_KEY",
      description: "Pushsafer 私钥，用于认证 API 请求。在 Pushsafer 仪表板中找到：https://www.pushsafer.com/。",
    },
  },
};
