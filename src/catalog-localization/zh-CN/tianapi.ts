import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "天聚数行 TianAPI",
  description: "包含黄历与星座信息的数据查询服务",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_TIANAPI_KEY",
      description:
        "登录 https://www.tianapi.com/login.html，在控制台 > 数据管理 > 我的密钥中复制 Key。连接前请先开通账号信息查询接口：https://www.tianapi.com/apiview/96。连接验证会查询一次账户，优先消耗该接口赠送的次数，用完后扣除天豆。需要使用的业务接口也须分别开通。",
    },
  },
};
