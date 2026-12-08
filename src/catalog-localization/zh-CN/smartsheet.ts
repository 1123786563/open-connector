import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Smartsheet",
  description: "通过协作表格管理项目与团队工作",
  auth: {
    api_key: {
      label: "访问令牌",
      placeholder: "SMARTSHEET_ACCESS_TOKEN",
      description:
        "Smartsheet 访问令牌，用作 Bearer 令牌。可在 Smartsheet 的账户 > 应用与集成 > API 访问中生成：https://developers.smartsheet.com/api/smartsheet/guides/basics/authentication。",
    },
  },
};
