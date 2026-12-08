import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Respond.io",
  description: "共享客户会话与联系人管理",
  auth: {
    api_key: {
      label: "开发者 API 访问令牌",
      placeholder: "RESPOND_IO_ACCESS_TOKEN",
      description:
        "Respond.io 开发者 API 访问令牌，作为 Bearer 令牌发送。开发者 API 需要 Growth 或更高版本套餐。可按照官方指南在工作区设置 > 集成 > 开发者 API 中创建令牌：https://respond.io/help/integrations/developer-api",
    },
  },
};
