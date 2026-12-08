import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "JigsawStack",
  description: "AI 网页搜索、翻译与文档处理",
  auth: {
    api_key: {
      label: "Secret API 密钥",
      placeholder: "JIGSAWSTACK_API_KEY",
      description:
        "随 x-api-key 请求头发送的 JigsawStack Secret API 密钥。可在官方控制台的“密钥”选项卡中创建或管理密钥：https://jigsawstack.com/dashboard。",
    },
  },
};
