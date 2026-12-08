import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Hunter",
  description: "商务邮箱查找、验证与线索补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "HUNTER_API_KEY",
      description:
        "随 X-API-KEY 请求头传递的 Hunter API 密钥。可在 Hunter 控制台的 API 页面查找或创建：https://help.hunter.io/en/articles/1970978-what-is-and-where-i-can-find-my-api-secret-key。",
    },
  },
};
