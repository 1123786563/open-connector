import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "OKSign",
  description: "电子文档签署与签名流程管理",
  auth: {
    api_key: {
      label: "账户号",
      placeholder: "100693",
      description:
        "OKSign 账户号，用作 x-oksign-authorization 的第一部分。登录后从 OKSign API 控制台创建或管理 API 访问：https://www.oksign.be/public/api/。",
    },
  },
};
