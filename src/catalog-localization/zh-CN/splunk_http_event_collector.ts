import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Splunk HTTP Event Collector",
  description: "通过 HTTP 接收结构化事件与日志文本",
  auth: {
    api_key: {
      label: "HEC 令牌",
      placeholder: "SPLUNK_HEC_TOKEN",
      description:
        "Splunk HTTP Event Collector 令牌随 Authorization 标头发送。在 Splunk Web 中，打开设置 > 数据输入 > HTTP Event Collector 以创建或查看令牌：https://help.splunk.com/en/splunk-enterprise/get-data-in/collect-http-event-data/set-up-and-use-http-event-collector-in-splunk-web。",
    },
  },
};
