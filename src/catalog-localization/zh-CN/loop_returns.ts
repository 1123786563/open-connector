import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Loop Returns",
  description: "电商商品退货与退货物流管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "LOOP_RETURNS_API_KEY",
      description:
        "Loop Returns API 密钥，随 X-Authorization 请求头发送。在 Loop Admin 的“退货管理 > 工具和集成 > 开发者工具”下生成：https://admin.loopreturns.com/settings/developers。",
    },
  },
};
