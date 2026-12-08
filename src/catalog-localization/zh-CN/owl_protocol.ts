import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Owl Protocol",
  description: "数字代币基础设施与项目元数据管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "OWL_PROTOCOL_API_KEY",
      description:
        "Owl Protocol API 密钥，通过 x-api-key 头发送。从官方快速入门注册，然后复制为您的项目显示的密钥：https://docs.owlprotocol.xyz/quickstart。",
    },
  },
};
