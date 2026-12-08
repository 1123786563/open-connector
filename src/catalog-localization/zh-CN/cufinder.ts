import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CUFinder",
  description: "企业与职业人士资料查找和补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CUFINDER_API_KEY",
      description:
        "CUFinder API 密钥，通过 x-api-key 请求头发送。登录后可在 CUFinder 控制台的 Account > API key 中获取：https://dashboard.cufinder.io。",
    },
  },
};
