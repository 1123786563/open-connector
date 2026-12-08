import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Dixa",
  description: "客户服务对话、联系人记录与坐席协作",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "dixa_api_token",
      description:
        "Dixa API 令牌，通过 Authorization 请求头发送。管理员可在 Dixa 的“设置 > 管理 > 集成 > API 令牌”中创建：https://docs.dixa.io/docs/tutorial-create-an-api-token。",
    },
  },
};
