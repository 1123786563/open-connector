import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "BigPicture.io",
  description: "通过域名和 IP 查询补全企业资料",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BIGPICTURE_API_KEY",
      description:
        "在 Authorization 请求头中发送的 BigPicture API 密钥。请从 BigPicture 官方网站请求 API 访问权限或登录：https://bigpicture.io",
    },
  },
};
