import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "支付宝",
  description: "支付宝收款链接、交易查询与退款",
  auth: {
    custom_credential: {
      fields: {
        appId: {
          label: "应用 App ID",
          description:
            "打开 https://aipay.alipay.com，选择「一站式接入 → VibePay → 网页应用」，复制对应环境的 AIPAY_APP_ID。",
        },
        privateKey: {
          label: "应用私钥",
          description:
            "打开 https://aipay.alipay.com，选择「一站式接入 → VibePay → 网页应用」，填写对应环境的 AIPAY_PRIVATE_PKCS_KEY（非 Java 语言私钥）或 AIPAY_PRIVATE_KEY。私钥仅用于本地 RSA2 签名。",
        },
        alipayPublicKey: {
          label: "支付宝公钥",
          description:
            "打开 https://aipay.alipay.com，选择「一站式接入 → VibePay → 网页应用」，复制用于响应验签的 AIPAY_ALIPAY_PUBLIC_KEY。请勿填入应用公钥 AIPAY_PUBLIC_KEY。",
        },
        environment: {
          label: "环境",
          placeholder: "prod",
          description:
            "正式环境填 prod（默认），测试环境填 sandbox，并使用同一环境的凭据。打开 https://aipay.alipay.com，选择「一站式接入 → VibePay → 网页应用」，查看接入与沙箱测试步骤。",
        },
        appAuthToken: {
          label: "应用授权令牌",
          description: "服务商代商户调用时填写，接入自己的应用时留空。生成的支付链接会包含此令牌。",
        },
      },
    },
  },
};
