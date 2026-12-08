import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Chargeblast",
  description: "支付争议预警与拒付防范管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CHARGEBLAST_API_KEY",
      description:
        "Chargeblast API 密钥，通过 X-API-Key 请求头发送。从 Chargeblast 开发者设置页面获取：https://app.chargeblast.com/settings/developer",
    },
  },
};
