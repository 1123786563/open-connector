import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Canny",
  description: "客户功能需求、反馈看板与讨论管理",
  auth: {
    api_key: {
      label: "Secret API 密钥",
      placeholder: "canny_secret_api_key",
      description:
        "作为 apiKey POST 参数发送的 Canny Secret API 密钥。可在您的 Canny 公司设置中找到：https://developers.canny.io/install/security",
    },
  },
};
