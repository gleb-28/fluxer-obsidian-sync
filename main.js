// Load environment variables using Node's native .env support (no dependencies)
const { loadEnvFile } = require('node:process');
try {
  loadEnvFile(require('path').join(__dirname, '.env'));
} catch (e) {
  if (e.code !== 'ENOENT') throw e; // no .env file is fine; env vars may come from the shell
}

process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const fs = require('fs');
const path = require('path');

// --- Configuration & Validation ---
const config = {
  fluxerUrl: process.env.FLUXER_URL,
  botToken: process.env.FLUXER_TOKEN,
  channelId: process.env.CHANNEL_ID,
  vaultPath: process.env.VAULT_PATH,
  inboxFile: process.env.INBOX_FILE || 'Inbox.md',
};

// Fail fast if critical env vars are missing
if (!config.fluxerUrl || !config.botToken || !config.channelId || !config.vaultPath) {
  console.error('❌ Missing required environment variables in .env file.');
  process.exit(1);
}

// Ensure vault path exists before trying to write
if (!fs.existsSync(config.vaultPath)) {
  console.error(`❌ Vault path does not exist: ${config.vaultPath}`);
  process.exit(1);
}

async function sync() {
  const url = `${config.fluxerUrl}/channels/${config.channelId}/messages?limit=50`;
  const headers = { 'Authorization': `Bot ${config.botToken}` };

  try {
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error(`Fluxer API returned ${res.status}`);
    
    const messages = await res.json();
    const userMessages = messages.filter(msg => !msg.author.bot);

    if (userMessages.length === 0) {
      console.log('✅ Fluxer Inbox is empty.');
      return;
    }

    console.log(`\n📥 Found ${userMessages.length} new messages.`);

    let newContent = '';
    for (const msg of userMessages.reverse()) {
      const time = new Date(msg.timestamp).toLocaleString();
      newContent += `**Time:** ${time}\n\n${msg.content}\n\n---\n\n`;
    }

    const filePath = path.join(config.vaultPath, config.inboxFile);
    const existingContent = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : '';
    
    // Prepend new messages to the top of the file
    fs.writeFileSync(filePath, newContent + existingContent);
    console.log(`✅ Wrote to ${filePath}`);

    console.log('🗑️ Deleting messages from Fluxer...');
    for (const msg of userMessages) {
      const deleteRes = await fetch(`${config.fluxerUrl}/channels/${config.channelId}/messages/${msg.id}`, {
        method: 'DELETE',
        headers
      });
      
      if (deleteRes.ok) {
        const snippet = msg.content.length > 30 ? msg.content.substring(0, 30) + '...' : msg.content;
        console.log(`   🗑️ Deleted: "${snippet}"`);
      } else {
        console.error(`   ❌ Failed to delete ${msg.id}: HTTP ${deleteRes.status}`);
      }
    }
    console.log('✨ Sync complete.\n');

  } catch (error) {
    console.error('❌ Sync failed:', error.message);
  }
}

// Run once and exit
sync().then(() => process.exit(0)).catch(() => process.exit(1));
