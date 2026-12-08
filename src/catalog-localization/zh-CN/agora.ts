import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Agora",
  description: "面向应用的实时语音与视频通信基础设施",
  auth: {
    api_key: {
      label: "客户密钥",
      placeholder: "AGORA_CUSTOMER_SECRET",
      description:
        "Agora 客户密钥，用作 Basic Auth 密码。在 Agora 控制台的 RESTful API 设置中查看客户 ID 和客户密钥：https://console.agora.io/v2",
    },
  },
};
