import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Databar.ai",
  description: "业务数据表与多步骤资料补全流程",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DATABAR_API_KEY",
      description:
        "Databar API 密钥，通过 x-apikey 请求头发送。可在 Databar 工作区的 Integrations 下找到：https://docs.databar.ai/quickstart-rest",
    },
  },
};
