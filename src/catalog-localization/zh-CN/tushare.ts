import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Tushare",
  description: "股票行情、估值与金融市场数据集",
  auth: {
    api_key: {
      label: "Tushare 令牌",
      placeholder: "TUSHARE_TOKEN",
      description:
        "Tushare 令牌，用作 HTTP API 请求中的 token 字段。登录后打开个人中心 > 账户和 TOKEN，然后复制，详见 https://tushare.pro/document/1?doc_id=39。",
    },
  },
};
