import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "白牛数据",
  description: "企业登记、股权结构与经营信息查询",
  auth: {
    api_key: {
      label: "Client Key",
      placeholder: "填写白牛 Client Key",
      description:
        "从 https://api.bainiudata.com/ 个人中心复制 Client Key。连接仅检查必填项，首次 API 请求才验证凭据及权限。查询可能消耗服务商额度。",
    },
  },
};
