import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Passcreator",
  description: "数字钱包票卡与模板式凭证制作",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "PASSCREATOR_API_KEY",
      description:
        "Passcreator API 密钥，通过 Authorization 请求头发送，无前缀。可在 https://app.passcreator.com/customeruser/apikeys 创建或管理 API 密钥",
    },
  },
};
