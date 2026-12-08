import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Salesforge",
  description: "管理拓客联系人、工作区标签和禁止联系名单",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "Salesforge API 密钥",
      description:
        "在 Salesforge 的 Settings > API 创建密钥：https://app.salesforge.ai。通过 Authorization 请求头发送，无需 Bearer 前缀。API 访问需要符合条件的 Salesforge 套餐。",
    },
  },
};
