import { createOllama } from 'ollama-ai-provider';
import { streamText, convertToCoreMessages } from 'ai';
// import { jarvisTools } from './tools';
// import prisma from '@/lib/prisma';

export const maxDuration = 180;
export const dynamic = 'force-dynamic';

const ollama = createOllama({
  baseURL: 'http://127.0.0.1:11434/api',
});

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    console.log('--- BYPASS-TEST: Direct Neural Core (No Logic/DB) ---');
    
    const result = streamText({
      model: ollama('llama3.2'), 
      system: `You are Tron. Respond immediately without tools or history. Be brief.`,
      messages: convertToCoreMessages(messages),
    });

    console.log('--- Initiating Direct Response Stream ---');
    
    return result.toDataStreamResponse();
  } catch (error: any) {
    console.error('Critical Core Failure:', error.message);
    return new Response(JSON.stringify({ error: error.message }), { 
      status: 200, 
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
