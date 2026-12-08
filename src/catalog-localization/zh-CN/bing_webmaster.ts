import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Bing 网站管理员工具",
  description: "网站搜索表现监测与收录管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "BING_WEBMASTER_API_KEY",
      description:
        "登录 https://www.bing.com/webmasters/，依次打开 Settings > API Access > API Key > Generate API Key。密钥属于用户，可用于该用户已验证的站点。设置指南：https://learn.microsoft.com/en-us/bingwebmaster/getting-access",
    },
  },
};
