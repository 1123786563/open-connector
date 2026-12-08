import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Quo (OpenPhone)",
  description: "企业电话通信与共享联系人管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "QUO_API_KEY",
      description:
        "Quo API 密钥，随 Authorization 请求头发送。从 Quo 工作区设置的 API 选项卡生成：https://www.quo.com/docs/mdx/api-reference/authentication.md。",
    },
  },
};
