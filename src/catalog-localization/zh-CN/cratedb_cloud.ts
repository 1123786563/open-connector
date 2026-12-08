import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CrateDB Cloud",
  description: "托管数据库集群、项目与云资源管理",
  auth: {
    api_key: {
      label: "API Secret",
      placeholder: "CRATEDB_CLOUD_API_SECRET",
      description:
        "用作 HTTP Basic Auth 密码的 CrateDB Cloud API Secret。请在 CrateDB Cloud 账户设置中生成 API 密钥和 Secret：https://console.cratedb.cloud/account/settings",
    },
  },
};
