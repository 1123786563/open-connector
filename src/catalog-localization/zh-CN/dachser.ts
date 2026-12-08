import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DACHSER",
  description: "按交付编号查询货运进度与运输状态",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DACHSER_API_KEY",
      description:
        "DACHSER API 密钥，通过 X-API-Key 请求头发送。在 https://api-portal.dachser.com/bi.b2b.portal/api/information 创建门户登录并申请生产密钥",
    },
  },
};
