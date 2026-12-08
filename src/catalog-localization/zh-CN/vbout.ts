import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "VBOUT",
  description: "基于联系人列表与受众资料的营销自动化",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "VBOUT_API_KEY",
      description:
        "VBOUT 用户或应用 API 密钥，作为 key 查询参数发送。在设置 > API 集成下查看或生成：https://help.vbout.com/knowledge-base/api-and-connectors/。",
    },
  },
};
