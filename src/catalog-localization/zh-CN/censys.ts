import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Censys",
  description: "主机、证书与网站的互联网资产情报",
  auth: {
    api_key: {
      label: "个人访问令牌",
      placeholder: "CENSYS_PERSONAL_ACCESS_TOKEN",
      description:
        "Censys 个人访问令牌，通过 Authorization Bearer 请求头发送。可在 Censys Platform 账户设置中创建或查看令牌：https://platform.censys.io",
    },
  },
};
