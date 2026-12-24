# Fluxer to Obsidian Inbox Sync

A lightweight Node.js script that fetches messages from a private Fluxer channel (your "Inbox"), writes them to a Markdown file in your Obsidian vault, and deletes them from Fluxer. 

Designed specifically for self-hosted Fluxer instances and Flatpak Obsidian setups.

## Prerequisites

- **Node.js** v18.0.0 or higher (required for native `fetch` support).
- A **Fluxer Bot** with a valid token and `Manage Messages` permissions in the target channel.
- An **Obsidian Vault** (local or Flatpak).

## Installation

1. Clone or download this repository to your computer.
2. Open a terminal in the project folder and install dependencies:
   
   ```bash
   npm install
   ```

3. Create a .env file in the root directory (copy from .env.example if available) and fill in your details: 

   ```env
   FLUXER_URL=http://192.168.1.50:3000/api/v1 
   FLUXER_TOKEN=YOUR_FLUXER_BOT_TOKEN
   CHANNEL_ID=YOUR_INBOX_CHANNEL_ID
   VAULT_PATH=/home/yourusername/YourVaultName
   INBOX_FILE=Inbox/Fluxer_Inbox.md
   ```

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
- **`Missing required environment variables`**: Ensure your `.env` file is in the same folder as `fluxer-sync.js` and contains all 4 required variables.
- **Messages sync but don't delete**: Ensure your Fluxer Bot has the **Manage Messages** permission enabled in the Server Roles settings.
   
### How to use this now:

1. Replace your files with the code above.
2. Run `npm install` one last time to ensure `dotenv` is saved in your `node_modules`.
3. Run `npm start` to test it. It will now give you a clear error if your `.env` is missing, and the dates will look much cleaner in your Obsidian file!
