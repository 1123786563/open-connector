import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Salesforce",
  description: "客户关系管理、业务报表与流程自动化",
  auth: {
    oauth2: {
      fields: {
        loginUrl: {
          label: "Salesforce 登录入口",
          placeholder: "login",
          description:
            "默认填写 login；Sandbox 填写 test；专属组织填写 .salesforce.com 前的部分，例如 acme.my。也支持完整的 Salesforce HTTPS 登录地址。",
        },
      },
    },
  },
};
