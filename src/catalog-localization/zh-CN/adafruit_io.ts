import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Adafruit IO",
  description: "物联网数据采集与时序数据流管理",
  auth: {
    api_key: {
      label: "Adafruit IO 密钥",
      placeholder: "ADAFRUIT_IO_KEY",
      description:
        "Adafruit IO API 密钥，随 X-AIO-Key 请求头发送。请在 Adafruit IO 账户页面查看或重新生成：https://io.adafruit.com/。",
    },
  },
};
