import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Luno",
  description: "加密货币交易账户与市场数据",
  auth: {
    api_key: {
      label: "API Key Secret",
      placeholder: "LUNO_API_KEY_SECRET",
      description:
        "Luno API Key Secret，用作 HTTP Basic 密码。可在 Luno 个人资料 > 安全 > API 密钥中与密钥 ID 一同创建：https://www.luno.com/wallet/settings/api_keys",
    },
  },
};
