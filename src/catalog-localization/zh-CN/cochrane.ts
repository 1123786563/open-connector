import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cochrane",
  description: "系统综述文档、版本与翻译记录",
  auth: {
    custom_credential: {
      fields: {
        authMethod: {
          label: "认证方法",
          placeholder: "basic 或 bearer",
          description:
            "选择 basic 使用 Cochrane 账户凭据，或选择 bearer 使用 OAuth 2.0 访问令牌。Cochrane 认证文档：https://documentation.cochrane.org/spaces/API/pages/117377312/Review+Document+API",
        },
        username: {
          label: "用户名",
          placeholder: "Cochrane 账户用户名",
          description: "仅当认证方法为 basic 时使用的 Cochrane 账户用户名。",
        },
        password: {
          label: "密码",
          placeholder: "Cochrane 账户密码",
          description: "仅当认证方法为 basic 时使用的 Cochrane 账户密码。",
        },
        bearerToken: {
          label: "Bearer 令牌",
          placeholder: "OAuth 2.0 访问令牌",
          description:
            "颁发给已注册 Cochrane 客户端的 OAuth 2.0 访问令牌，仅当认证方法为 bearer 时使用。请参阅 https://documentation.cochrane.org/spaces/API/pages/110237592/Cochrane+Account+Single+Sign-on",
        },
      },
    },
  },
};
