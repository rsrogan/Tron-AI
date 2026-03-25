async function pullLighterModel() {
  try {
    console.log('Initiating Pull: llama3.2:1b (1.3GB)...');
    const res = await fetch('http://127.0.0.1:11434/api/pull', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'llama3.2:1b', stream: false }),
    });
    console.log('--- Pull Initiated Successfully ---');
    console.log('Tron will now use the 1B model for lightning responses.');
  } catch (err) {
    console.error('Pull failed:', err.message);
  }
}
pullLighterModel();
