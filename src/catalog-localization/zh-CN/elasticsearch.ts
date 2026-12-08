import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Elasticsearch",
  description: "面向索引文档的搜索与分析引擎",
  auth: {
    api_key: {
      label: "编码 API 密钥",
      placeholder: "base64-encoded-id-and-api-key",
      description:
        "Elasticsearch 编码 API 密钥，随 Authorization ApiKey 请求头发送。在 Kibana 堆栈管理或使用 Elasticsearch 创建 API 密钥 API 中创建或查看 API 密钥：https://www.elastic.co/docs/api/doc/elasticsearch/operation/operation-security-create-api-key。",
    },
    custom_credential: {
      fields: {
        baseUrl: {
          label: "Elasticsearch URL",
          placeholder: "https://es.example.com:9200",
          description:
            "您自己部署的 Elasticsearch API 基础 URL，包括所需的任何代理路径。部署必须可通过公共互联网访问：私有、环回、链路本地和云元数据地址将被拒绝。",
        },
        username: {
          label: "用户名",
          description: "用于您自己的 Elasticsearch 部署的基本认证用户名。",
        },
        password: {
          label: "密码",
          description: "用于您自己的 Elasticsearch 部署的基本认证密码。",
        },
      },
    },
  },
};
