/**
 * MCP Server Starter
 * 
 * 快速构建 MCP 服务的模板
 * 包含工具(Tools)、资源(Resources)、提示(Prompts)的基本实现
 */
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ListPromptsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

// 服务器配置
const SERVER_NAME = "mcp-server-starter";
const SERVER_VERSION = "1.0.0";

/**
 * 工具定义
 * 工具允许服务器执行实际操作
 */
const tools = [
  {
    name: "hello",
    description: "向服务器发送问候语，获取欢迎消息",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "你的名字",
        },
      },
      required: ["name"],
    },
  },
  {
    name: "echo",
    description: "回显你发送的消息",
    inputSchema: {
      type: "object",
      properties: {
        message: {
          type: "string",
          description: "要回显的消息",
        },
      },
      required: ["message"],
    },
  },
  {
    name: "get_info",
    description: "获取服务器信息",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];

/**
 * 资源定义
 * 资源提供对数据的只读访问
 */
const resources = [
  {
    uri: "starter://info",
    name: "Server Information",
    description: "关于此 MCP 服务器的信息",
    mimeType: "application/json",
  },
  {
    uri: "starter://capabilities",
    name: "Server Capabilities",
    description: "此服务器支持的功能列表",
    mimeType: "application/json",
  },
];

/**
 * 提示定义
 * 提示是可重用的提示模板
 */
const prompts = [
  {
    name: "hello-prompt",
    description: "生成问候语提示",
    arguments: [
      {
        name: "name",
        description: "要问候的人的名字",
        required: true,
      },
    ],
  },
];

// 工具处理函数映射
const toolHandlers: Record<string, (args: any) => any> = {
  hello: ({ name }: { name: string }) => ({
    message: `你好，${name}！欢迎使用 MCP Server Starter 🚀`,
    timestamp: new Date().toISOString(),
  }),

  echo: ({ message }: { message: string }) => ({
    echo: message,
    length: message.length,
    timestamp: new Date().toISOString(),
  }),

  get_info: () => ({
    name: SERVER_NAME,
    version: SERVER_VERSION,
    description: "MCP Server Starter - 快速构建 MCP 服务的模板",
    capabilities: {
      tools: tools.length,
      resources: resources.length,
      prompts: prompts.length,
    },
  }),
};

/**
 * 创建 MCP 服务器
 */
const server = new Server(
  {
    name: SERVER_NAME,
    version: SERVER_VERSION,
  },
  {
    capabilities: {
      tools: {},
      resources: {},
      prompts: {},
    },
  }
);

// 处理工具列表请求
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools };
});

// 处理资源列表请求
server.setRequestHandler(ListResourcesRequestSchema, async () => {
  return { resources };
});

// 处理提示列表请求
server.setRequestHandler(ListPromptsRequestSchema, async () => {
  return { prompts };
});

// 处理工具调用请求
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  const handler = toolHandlers[name];
  if (!handler) {
    return {
      content: [
        {
          type: "text",
          text: `错误: 未知工具 "${name}"`,
        },
      ],
      isError: true,
    };
  }

  try {
    const result = handler(args || {});
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `错误: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      isError: true,
    };
  }
});

/**
 * 启动服务器
 */
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(`${SERVER_NAME} v${SERVER_VERSION} 已启动...`);
}

main().catch((error) => {
  console.error("启动失败:", error);
  process.exit(1);
});
