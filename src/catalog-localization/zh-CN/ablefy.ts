import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ablefy",
  description: "数字产品与在线课程销售平台",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ABLEFY_API_KEY",
      description:
        "ablefy API 密钥，作为 key 查询参数发送。在 ablefy 账户的设置 > 集成 > ablefyAPI 中生成：https://app.ablefy.io/。",
    },
  },
};
