# Fitting the backend into the monorepo

Apply after `express-backend:create-backend` has written `server/`.

## 1. One `api/` folder at the repo root

- Move `server/api/` to `api/`.
- In `server/CLAUDE.md`, change the `api/` layout line to `../api/`, and `api/<module>.md` to `../api/<module>.md`.
- In `server/README.md`, change `[api/README.md](api/README.md)` to `[api/README.md](../api/README.md)`.
- Delete `server/.git` if the skill created one. The repo has a single git root.

## 2. Mobile refresh tokens (only when `app/` exists)

Web clients get the refresh token in an `httpOnly` cookie. The mobile app keeps it in `expo-secure-store`, so it needs the token in the body. The app identifies itself with `X-Client: mobile`. For those requests the server reads the token from the body only, never from the cookie, so a script on the website cannot use the header to read a browser user's refresh token.

In `server/src/modules/auth/controllers/auth.controller.js`, replace `refreshTokenOf` with:

```js
const isMobile = (req) => req.get('X-Client') === 'mobile';

const refreshTokenOf = (req) => (
  isMobile(req) ? req.body?.refreshToken : req.cookies?.[config.cookie.refreshName]
) ?? null;

const deliverSession = (req, res, { refreshToken, ...session }) => {
  if (isMobile(req)) {
    return { ...session, refreshToken };
  }
  if (refreshToken) {
    setRefreshCookie(res, refreshToken);
  }
  return session;
};
```

Then in `signUp`, `signIn` and `refreshSession`, drop the `setRefreshCookie` calls and return `deliverSession(req, res, { accessToken, refreshToken, user })` as the response data (`{ accessToken, refreshToken }` in `refreshSession`).

Document it in `api/auth.md`:

- Requests with `X-Client: mobile` get `refreshToken` in `data` and no cookie, on sign-up, sign-in and refresh.
- Such requests send `{ "refreshToken" }` in the body of `/auth/refresh` and `/auth/logout`.
- `refreshToken` is `null` when two refreshes race. The client then keeps the token it has saved.
- `isCurrent` in `GET /auth/sessions` is always `false` for mobile.

## 3. What the other apps expect

| Contract | Used by |
|---|---|
| `POST /v1/auth/sign-up`, `/sign-in` → `{ accessToken, user }` | client, app |
| `POST /v1/auth/refresh` → `{ accessToken }` | client, app |
| `POST /v1/auth/logout`, `/logout-all` | client, app |
| `GET /v1/auth/me` → `{ user }`, `GET /v1/auth/sessions` → `{ sessions }` | client, app |
| Port `5000`, `CORS_ORIGIN=http://localhost:5173` | client |

If the plan changes sign-in, for example to Google only, change the server, `api/auth.md`, `client/src/features/auth/` and `app/src/features/auth/` together.
