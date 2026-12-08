import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SonarQube Cloud",
  description: "云端代码质量分析与软件问题检测",
  auth: {
    api_key: {
      label: "令牌",
      placeholder: "SONAR_TOKEN",
      description:
        "SonarQube Cloud 个人访问令牌或组织范围的令牌，作为 Bearer 令牌发送。从“我的账户 > 安全”创建令牌：https://sonarcloud.io/account/security",
    },
  },
};
