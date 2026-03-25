async function testOllama() {
  try {
    const res = await fetch('http://127.0.0.1:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'llama3.2', prompt: 'hi', stream: false }),
    });
    const data = await res.json();
    console.log('--- Ollama Diagnostic Result ---');
    console.log('Model: llama3.2');
    console.log('Response:', data.response);
  } catch (err) {
    console.error('--- Ollama Diagnostic Failed ---');
    console.error(err);
  }
}
testOllama();
