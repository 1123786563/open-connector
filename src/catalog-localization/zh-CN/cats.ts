import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CATS",
  description: "候选人、企业与职位资料的招聘跟踪",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "cats_api_key",
      description: "CATS v3 API 密钥，通过 Authorization Token 请求头发送。可在 CATS 的“管理”设置页面中创建。",
    },
  },
};
