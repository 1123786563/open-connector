import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Mautic",
  description: "营销自动化、联系人档案与受众分群",
  auth: {
    custom_credential: {
      fields: {
        baseUrl: {
          label: "实例 URL",
          placeholder: "https://mautic.example.com",
          description:
            "您的 Mautic 实例的公共 HTTPS URL。请在“配置 > API 设置”下启用 API。接受实例根目录和以 /api 结尾的 URL；连接器无法访问私有和本地网络地址。参见 https://docs.mautic.org/en/7.2/configuration/settings.html#api-settings",
        },
        username: {
          label: "用户名",
          placeholder: "mautic-user",
          description: "具有访问所需联系人和细分权限的 Mautic 用户的用户名。",
        },
        password: {
          label: "密码",
          placeholder: "输入密码",
          description:
            "Mautic 用户的密码。实例管理员必须在“配置 > API 设置”下启用基本认证。参见 https://devdocs.mautic.org/en/7.1/rest_api/authentication.html#basic-authentication",
        },
      },
    },
  },
};
