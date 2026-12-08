import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "顺丰速运",
  description: "快递寄件、物流追踪与运单管理",
  auth: {
    custom_credential: {
      fields: {
        partnerId: {
          label: "合作伙伴 ID",
          placeholder: "SF_EXPRESS_PARTNER_ID",
          description:
            "顺丰开放平台应用的 partnerID（顾客编码）。请在 https://open.sf-express.com 创建应用并完成实名认证。",
        },
        checkWord: {
          label: "校验码",
          placeholder: "SF_EXPRESS_CHECK_WORD",
          description: "同一顺丰开放平台应用的 checkWord，用于请求签名。新应用需先通过沙箱联调才能访问生产环境。",
        },
        signatureAlgorithm: {
          label: "Signature Algorithm",
          placeholder: "standard_md5",
          description:
            "The msgDigest algorithm selected when the partnerID was created: standard_md5 (default), simple_md5, or sm3. Check the application's Digital Signature Method setting in SF Express Open Platform.",
        },
        cityClientCode: {
          label: "City Delivery Client Code",
          placeholder: "SF_EXPRESS_CITY_CLIENT_CODE",
          description:
            "The clientCode assigned separately for SF city-delivery APIs. Required only for freight_city_* actions; it is not the Open Platform partnerID.",
        },
        sandbox: {
          label: "沙箱模式",
          placeholder: "true",
          description: "设为 true 时调用顺丰沙箱环境；省略或设为 false 时调用生产环境。",
        },
      },
    },
  },
};
