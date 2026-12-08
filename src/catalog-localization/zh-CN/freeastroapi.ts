import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "FreeAstroAPI",
  description: "占星、命理与天文历法计算",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "FREE_ASTRO_API_KEY",
      description:
        "通过 x-api-key 请求头传递的 FreeAstroAPI 密钥。从仪表盘的 API Key 区域获取：https://www.freeastroapi.com/dashboard",
    },
  },
};
