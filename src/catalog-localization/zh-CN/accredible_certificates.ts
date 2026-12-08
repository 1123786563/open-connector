import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Accredible Certificates",
  description: "用于记录学习成果的数字证书与徽章",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "ACCREDIBLE_API_KEY",
      description:
        "Accredible API 密钥，在 Authorization 请求头中以 Token token=<API key> 格式发送。在 Accredible 的 API Management 中创建或查看 API 密钥：https://help.accredible.com/s/article/how-do-i-find-my-integration-api-key。",
    },
  },
};
