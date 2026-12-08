import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Clay",
  description: "面向销售团队的企业与联系人资料补全",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "Clay API 密钥",
      description:
        "在 Clay 的 Settings → Account → API keys（测试版）中创建 API 密钥，请求通过 clay-api-key 请求头发送：https://app.clay.com/workspaces/~/settings/account?accountTab=api-keys-beta",
    },
  },
};
