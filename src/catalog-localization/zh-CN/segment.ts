import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Segment",
  description: "通过身份信息与行为事件采集客户数据",
  auth: {
    api_key: {
      label: "写入密钥",
      placeholder: "SEGMENT_WRITE_KEY",
      description:
        "Segment 源写入密钥，作为 writeKey JSON 请求体字段发送。打开 Segment 应用，选择一个源，然后从源设置中复制其写入密钥：https://segment.com/docs/connections/find-writekey/。",
    },
  },
};
