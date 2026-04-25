import cors from 'cors';
import 'dotenv/config';
import express from 'express';
import OpenAI from 'openai';

function sleep(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

const openai = new OpenAI(
  {
    // 若没有配置环境变量，请用百炼API Key将下行替换为：apiKey: "sk-xxx",
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: process.env.BASE_URL
  }
);

async function handleRequest(req: any, res: any) {
  console.log("Received request:", req.body);
    await sleep(1000);
    const { text } = req.body;

    const { data: completion } = await openai.chat.completions.create({
        model: process.env.MODEL || '',  //此处以qwen-plus为例，可按需更换模型名称。模型列表：https://help.aliyun.com/zh/model-studio/getting-started/models
        messages: [
          {
            role: 'system',
            content: "I'm happy to assist you in any way I can. How can I be of service today?",
          },
          { role: 'user', content: text },
        ],
        stop: null,
        max_tokens: 150,
    }).withResponse();
    console.log(JSON.stringify(completion))

    const message = {
      id: completion.id, // Include ID
      created: completion.created,
      role: 'assistant',
      content: completion.choices[0].message.content, // Extract content from message
    };
    res.json({ message });
}

function createServer() {
  const app = express()
  app.use(express.json());  
  app.use(cors())
  
  return app;
}

const app = createServer();

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.post('/', (req, res) => {
  console.log("Received request:", req.body);
  handleRequest(req, res)
});

const server = app.listen(3001, () => {
  console.log("Server is running on port 3001");
});

server.on('error', (err) => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});
