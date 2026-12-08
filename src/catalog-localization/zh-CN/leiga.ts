import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Leiga",
  description: "项目规划与团队事项跟踪",
  auth: {
    api_key: {
      label: "个人 API 密钥",
      placeholder: "leiga_access_token",
      description:
        "Leiga 个人 API 密钥，随 accessToken 请求头发送。可在我的设置 > 个人 API 密钥中创建或管理：https://guide.leiga.com/personal/key",
    },
  },
};
