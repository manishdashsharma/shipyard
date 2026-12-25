# Run __NAME__ locally

Needs Node.js 22.18+ and Docker. Each app runs in its own terminal.

__IF_SERVER__
```bash
cd server
cp .env.example .env
docker compose up -d
npm install
npm run dev
```

The API runs on `http://localhost:5000/v1`. Set the secrets in `server/.env` before starting it.

__END__
__IF_CLIENT__
```bash
cd client
cp .env.example .env
npm install
npm run dev
```

The web app runs on `http://localhost:5173`.

__END__
__IF_APP__
```bash
cd app
cp .env.example .env
npm install
npm start
```

__END__
__IF_MARKETING__
```bash
cd marketing
npm install
npm run dev
```

The website runs on `http://localhost:3000`.

__END__
