import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PRTG Classic",
  description: "通过设备传感器与健康指标监控网络",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "prtg_api_key",
      description:
        "PRTG API 密钥，作为 apitoken 查询参数发送。可在 PRTG 的账户设置 > API 密钥中创建或查看：https://www.paessler.com/manuals/prtg/api_keys",
    },
  },
};
