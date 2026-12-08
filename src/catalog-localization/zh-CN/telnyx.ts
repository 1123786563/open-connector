import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Telnyx",
  description: "支持短信与彩信的云通信服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TELNYX_API_KEY",
      description:
        "Telnyx V2 API 密钥，作为 Bearer 令牌发送。在 Telnyx 门户中创建、轮换或撤销密钥：https://portal.telnyx.com/#/app/api-keys",
    },
  },
};
