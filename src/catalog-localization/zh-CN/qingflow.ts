import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "轻流",
  description: "通过无代码表单与流程管理业务记录",
  auth: {
    api_key: {
      label: "超级管理员访问令牌",
      placeholder: "QINGFLOW_ACCESS_TOKEN",
      description:
        "轻流 OPEN API 超级管理员访问令牌，会随 API 请求发送。登录 https://qingflow.com/passport/login 后，打开“轻商城 > 拓展插件 > 第三方连接 > OPEN API > 配置”复制令牌。",
    },
  },
};
