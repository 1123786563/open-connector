import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "星盘 API",
  description: "占星盘计算、图形与解读数据",
  auth: {
    api_key: {
      label: "API Token",
      placeholder: "XINGPAN_ACCESS_TOKEN",
      description:
        "用于排盘计算的星盘 access_token。限流测试 Token 见 https://www.xingpan.vip/astrology/Apiinterface；正式 Token 请联系官方微信 xingpanvip，并确认可用能力和调用额度。",
    },
  },
};
