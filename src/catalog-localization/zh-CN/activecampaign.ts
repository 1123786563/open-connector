import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ActiveCampaign",
  description: "邮件营销自动化与客户联系人管理",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "act_...",
      description:
        "ActiveCampaign API 令牌，随 Api-Token 请求头发送。可在开发者设置页面找到：https://help.activecampaign.com/hc/en-us/articles/207317590-Getting-started-with-the-API。",
    },
  },
};
