import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Firstbase",
  description: "办公设备库存与硬件资产管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FIRSTBASE_API_KEY",
      description:
        "Firstbase API 密钥，在 Authorization 请求头中以 ApiKey 形式发送。请从 Firstbase API 设置指南中创建或查看 API 凭据：https://support.firstbase.com/hc/en-us/articles/34906537518487-Getting-Started-with-the-Firstbase-API。",
    },
  },
};
