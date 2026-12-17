# Medicine Reminder Application (MERN)

A web application where each user logs in, adds medicines with a date and time, sees today's medicines on a dashboard, gets a reminder when one is due, and marks it as taken.

> Learning project only. It is not a medical product. Use sample data only.

**Live application:** _add your link after deployment_

## Features

- Register, login and logout
- Add, view, edit and delete medicines
- Mark a medicine as Taken
- Today's dashboard in time order, with an in-app reminder banner
- Labels: Upcoming, Due Now, Missed, Taken
- Protected pages; each user sees only their own medicines

### Reminder rules

| Label | When |
| --- | --- |
| Upcoming | The scheduled time has not arrived |
| Due Now | From the scheduled time up to 30 minutes after it |
| Missed | 30 minutes or more after it, and not marked as taken |
| Taken | Marked as taken |

The 30-minute window is `DUE_WINDOW_MINUTES` in `client/src/utils/reminder.js`. Labels refresh automatically with `useEffect`. Times are compared with the clock of the user's device.

## Technologies

MongoDB, Mongoose, Express, React, React Router, Node.js, Vite, bcrypt, JSON Web Token, plain CSS. `cors` and `dotenv` handle cross-origin requests and environment variables.

## Project structure

```
medicine-reminder/
  client/src/   components/  pages/  utils/  App.jsx  main.jsx
  server/       config/  models/  middleware/  controllers/  routes/  app.js  server.js  seed.js
  postman/      API test collection
  screenshots/
```

## Setup

Requirements: Node.js 20.19+ or 22.12+, and MongoDB (local or Atlas).

Backend:

```bash
cd server
npm install
cp .env.example .env    # then edit .env
npm run seed            # optional: test login and sample medicines
npm run dev
```

Frontend (second terminal):

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173

## Environment variables

| File | Name | Purpose |
| --- | --- | --- |
| server/.env | `PORT` | API port |
| server/.env | `MONGO_URI` | MongoDB connection string |
| server/.env | `JWT_SECRET` | Secret used to sign tokens |
| server/.env | `CLIENT_URL` | Frontend address allowed by CORS |
| client/.env | `VITE_API_URL` | Backend address ending in `/api` |

## API endpoints

| Method | Endpoint | Description | Token needed |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Create an account | No |
| POST | `/api/auth/login` | Log in | No |
| GET | `/api/medicines` | List my medicines | Yes |
| POST | `/api/medicines` | Add a medicine | Yes |
| GET | `/api/medicines/:id` | Get one medicine | Yes |
| PUT | `/api/medicines/:id` | Update a medicine | Yes |
| PATCH | `/api/medicines/:id/taken` | Mark as taken | Yes |
| DELETE | `/api/medicines/:id` | Delete a medicine | Yes |
| GET | `/api/health` | Server check | No |

Send the token as `Authorization: Bearer <token>`.

## Test login

Created by `npm run seed`:

- Email: `demo@example.com`
- Password: `Demo@123`

## Screenshots

| Login | Dashboard |
| --- | --- |
| https://github.com/Lokeshwari09/medicine-reminder/blob/main/output%20ss/login.png.png | ![Dashboard](screenshots/2-dashboard.png) |

| Add Medicine | Edit Medicine |
| --- | --- |
| ![Add](screenshots/3-add-medicine.png) | ![Edit](screenshots/4-edit-medicine.png) |

![All medicines](screenshots/5-all-medicines.png)

## AI usage

See [AI_PROMPTS.md](AI_PROMPTS.md).
