import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Xodo Sign",
  description: "支持模板与审计记录的文档电子签署",
  auth: {
    api_key: {
      label: "API 访问密钥",
      placeholder: "XODO_SIGN_ACCESS_KEY",
      description:
        "Xodo Sign API 访问密钥，作为 access_key 查询参数发送。在您的 Xodo Sign 账户中，打开左上角菜单并选择 Developer 以查看或重置：https://support.apryse.com/support/solutions/articles/35000297407-api-frequently-asked-questions",
    },
  },
};
