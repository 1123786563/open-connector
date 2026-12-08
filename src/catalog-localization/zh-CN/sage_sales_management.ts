import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Sage Sales Management",
  description: "客户、联系人与商机的销售关系管理",
  auth: {
    custom_credential: {
      fields: {
        publicApiKey: {
          label: "公共 API 密钥",
          placeholder: "SAGE_SALES_MANAGEMENT_PUBLIC_API_KEY",
          description:
            "Sage Sales Management 公共 API 密钥，用作 /login 用户名。管理员可在 Web 应用或 ForceAdmin 的“设置 > 集成 > API 密钥管理”中找到 API 密钥：https://admin.forcemanager.net/#/app/apikeys。",
        },
        privateApiKey: {
          label: "私有 API 密钥",
          placeholder: "SAGE_SALES_MANAGEMENT_PRIVATE_API_KEY",
          description:
            "Sage Sales Management 私有 API 密钥，用作 /login 密码。管理员可在 ForceAdmin API 密钥中查看或生成：https://admin.forcemanager.net/#/app/apikeys。",
        },
      },
    },
  },
};
