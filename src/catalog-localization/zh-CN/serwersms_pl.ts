import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SerwerSMS.pl",
  description: "短信发送、定时发送与送达状态追踪",
  auth: {
    api_key: {
      label: "API Token",
      placeholder: "SERWERSMS_API_TOKEN",
      description:
        "在客户面板 https://panel.serwersms.pl/ 的 Ustawienia interfejsów → HTTPS API → Tokeny API 中创建 token，连接时使用 Bearer 鉴权。",
    },
  },
};
