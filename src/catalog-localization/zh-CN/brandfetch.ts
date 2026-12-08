import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Brandfetch",
  description: "企业品牌资料、标志、配色与视觉素材",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BRANDFETCH_API_KEY",
      description:
        "Brandfetch API 密钥，用于 Authorization Bearer 头。注册开发者门户以获取：https://developers.brandfetch.com/register",
    },
  },
};
