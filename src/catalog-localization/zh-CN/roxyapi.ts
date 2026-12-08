import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "RoxyAPI",
  description: "占星、八字与塔罗工具及地点查询",
  auth: {
    api_key: {
      label: "服务端 API 密钥",
      placeholder: "sk_live_...",
      description:
        "RoxyAPI 服务端密钥。到 https://roxyapi.com/account?tab=keys 的 API Keys 页面创建或复制；新用户可在 https://roxyapi.com/pricing 开通套餐。完整密钥仅在创建后短时间内显示，请使用 sk_ 密钥，不要使用浏览器公开密钥 pk_。",
    },
  },
};
