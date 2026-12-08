import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Gigasheet",
  description: "大型表格数据集与数据补全管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "gigasheet_api_key",
      description:
        "Gigasheet API 密钥，通过 X-GIGASHEET-TOKEN 请求头发送。请按照身份验证指南创建令牌，或联系 support@gigasheet.com 获取 API 访问说明：https://gigasheet.readme.io/reference/authentication",
    },
  },
};
