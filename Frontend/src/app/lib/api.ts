export async function checkHealth(): Promise<boolean> {
  try {
    const res = await fetch('/api/health');
    return res.ok;
  } catch {
    return false;
  }
}

export async function getSystemMetrics(): Promise<{ cpu: number; ram: number } | null> {
  try {
    const res = await fetch('/api/system');
    if (!res.ok) return null;
    const data = await res.json();
    return { cpu: Math.round(data.cpu), ram: Math.round(data.ram) };
  } catch {
    return null;
  }
}

export async function sendChat(message: string, model = 'llama3.2'): Promise<string> {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, model }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Backend unavailable' }));
    throw new Error(err.detail || 'Chat request failed');
  }
  const data = await res.json();
  return data.reply;
}
