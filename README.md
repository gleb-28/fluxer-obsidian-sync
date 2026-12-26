# Fluxer to Obsidian Inbox Sync

A lightweight, dependency-free Node.js script that fetches messages from a private Fluxer channel (your "Inbox"), writes them to a Markdown file in your Obsidian vault, and deletes them from Fluxer. 

Designed specifically for self-hosted Fluxer instances and Flatpak Obsidian setups.

## Prerequisites

- **Node.js** v22.23.24 or higher.
- A **Fluxer Bot** with a valid token and `Manage Messages` permissions in the target channel.
- An **Obsidian Vault** (local or Flatpak).

## Installation

1. Clone or download this repository to your computer.
2. Create a .env file in the root directory (copy from .env.example if available) and fill in your details: 

   ```env
   FLUXER_URL=http://192.168.1.50:3000/api/v1 
   FLUXER_TOKEN=YOUR_FLUXER_BOT_TOKEN
   CHANNEL_ID=YOUR_INBOX_CHANNEL_ID
   VAULT_PATH=/home/yourusername/YourVaultName
   INBOX_FILE=Inbox/Fluxer_Inbox.md
   LOGS_ENABLED=false
   ```

## Environment Variables

| Variable       | Required | Description                                                                    |
|----------------|----------|--------------------------------------------------------------------------------|
| `FLUXER_URL`   | Yes      | Base URL of your Fluxer instance API (e.g. `http://host:3000/api/v1`).         |
| `FLUXER_TOKEN` | Yes      | Secret token for your Fluxer bot.                                              |
| `CHANNEL_ID`   | Yes      | ID of the private #inbox channel to sync from.                                 |
| `VAULT_PATH`   | Yes      | Absolute path to your Obsidian vault folder.                                   |
| `INBOX_FILE`   | No       | File inside the vault where messages are saved (default: `Inbox.md`).          |
| `LOGS_ENABLED` | No       | Enable verbose logging. Accepts only `"true"` or `"false"` (default: `false`). |

##  Usage

### Manual Run

Simply run the script from the terminal:
   
   ```bash
   npm start
   # or
   node main.js
   ```
*Note: You can run this command from any directory. The script automatically locates its own `.env` file.*
   
## Troubleshooting
   
- **`ERR_CERT_AUTHORITY_INVALID`**: The script has `NODE_TLS_REJECT_UNAUTHORIZED = '0'` built-in to bypass self-signed certificate errors for local Fluxer instances.
- **`Missing required environment variables`**: Ensure your `.env` file is in the same folder as `main.js` and contains all 4 required variables (`FLUXER_URL`, `FLUXER_TOKEN`, `CHANNEL_ID`, `VAULT_PATH`).
- **Messages sync but don't delete**: Ensure your Fluxer Bot has the **Manage Messages** permission enabled in the Server Roles settings.
