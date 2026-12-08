import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TPSCheck",
  description: "英国电话营销拒接登记状态查询",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "TPSCHECK_API_KEY",
      description:
        "随 Authorization Token 头发送的 TPSCheck API 密钥。从个人资料页面获取：https://www.tpscheck.uk/profile/",
    },
  },
};
