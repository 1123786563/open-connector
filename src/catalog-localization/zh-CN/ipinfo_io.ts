import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "IPinfo",
  description: "IP 地址地理定位与网络归属信息",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "ipinfo_token",
      description: "用于认证 API 请求的 IPinfo 访问令牌。可从 https://ipinfo.io/dashboard/lite 获取。",
    },
  },
};
