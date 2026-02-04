# Nigerian Dating API Documentation

## Auth Endpoints
- `POST /api/auth/register` - Register a new user
  - Body: `name`, `email`, `password`, `age`, `gender`, `state`, `lga`
- `POST /api/auth/login` - Login
  - Body: `email`, `password`

## User Endpoints
- `GET /api/users/profile` - Get current user profile (Protected)
- `PUT /api/users/profile` - Update current user profile (Protected)
- `GET /api/users/` - Get other users for discovery (Protected)
- `POST /api/users/:id/like` - Like a user (Protected). Returns `isMatch: true` if it's a mutual match.

## Message Endpoints
- `POST /api/messages` - Send a message (Protected, only to matches)
  - Body: `receiverId`, `content`
- `GET /api/messages/:userId` - Get conversation with a user (Protected)

## Nigerian Specifics
- Users are required to provide their `state` and `lga` (Local Government Area) upon registration.
- Discovery algorithm can be extended to prioritize users in the same state.
