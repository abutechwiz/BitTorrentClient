# BitTorrent Client

A simple BitTorrent client implementation in Node.js and TypeScript. This project demonstrates how to parse `.torrent` files and connect to a tracker to retrieve a list of peers.

## Features

- **Torrent Parsing**: Reads and decodes `.torrent` files using `bencode`.
- **Tracker Communication**: Connects to UDP trackers to announce presence and request peers.
- **Peer Discovery**: Retrieves and logs IP addresses and ports of available peers.
- **TypeScript**: Fully typed codebase for better development experience.

## Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- npm (usually comes with Node.js)

## Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd BitTorrentClient
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

## Usage

### Development

To run the client in development mode (using `ts-node`):

```bash
npm run dev
```

This will start the client, parse the sample torrent (`src/data/puppy.torrent`), and attempt to connect to the tracker.

### Production

To build and run the compiled JavaScript:

1.  **Build** the project:
    ```bash
    npm run build
    ```

2.  **Start** the client:
    ```bash
    npm start
    ```

## Project Structure

- `src/index.ts`: Entry point of the application.
- `src/torrent-parser.ts`: Handles reading and decoding of `.torrent` files.
- `src/tracker.ts`: Manages communication with the BitTorrent tracker (UDP protocol).
- `src/util.ts`: Utility functions (e.g., generating IDs).
- `src/logger.ts`: Custom logger configuration using `winston`.
- `src/data/`: Contains sample `.torrent` files.

## License

ISC
