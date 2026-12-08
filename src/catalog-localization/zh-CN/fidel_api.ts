import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Fidel API",
  description: "银行卡关联项目与支付交易数据",
  auth: {
    api_key: {
      label: "Secret API 密钥",
      placeholder: "FIDEL_API_SECRET_KEY",
      description:
        "用于只读品牌、卡片和交易端点的 Fidel API 密钥，通过 Fidel-Key 头发送。创建或登录 Fidel 仪表板以获取测试或生产密钥：https://dashboard.fidel.uk/sign-in",
    },
  },
};
