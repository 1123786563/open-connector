import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Dealroom",
  description: "用于商业研究的企业、投资者与交易情报",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DEALROOM_API_KEY",
      description:
        "用作 HTTP Basic 用户名（密码为空）的 Dealroom Premium API 密钥。请从 Dealroom 获取 API 访问权限，如需密钥请联系 support@dealroom.co：https://docs.dealroom.co/docs/premium-api。",
    },
  },
};
