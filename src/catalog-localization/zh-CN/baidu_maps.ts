import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "百度地图",
  description: "地点搜索、地址解析、路线与地理信息服务",
  auth: {
    api_key: {
      label: "AK（访问密钥）",
      placeholder: "百度地图 AK",
      description:
        "百度地图 AK，作为 `ak` 查询参数传递。可在 https://lbsyun.baidu.com/apiconsole/key 创建或管理密钥。当 AK 使用 SN 请求校验时，请添加可选的 SK。",
    },
  },
};
