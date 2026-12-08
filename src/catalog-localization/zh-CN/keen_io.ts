import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Keen IO",
  description: "事件数据采集与嵌入式分析查询",
  auth: {
    api_key: {
      label: "主 API 密钥",
      placeholder: "KEEN_MASTER_API_KEY",
      description:
        "随 Authorization 请求头发送的 Keen Master API 密钥。可在您的 Keen 项目设置中查找：https://keen.io/projects/。",
    },
  },
};
