## Features

- Display users in a responsive grid layout
- View user details in a modal
- Add new users with form validation
- Edit user information
- Delete users with confirmation
- Modern UI with Material-UI
- Responsive for desktop & mobile

## Installation

```bash
npm install
```

## Tech Stack

- React 19 + TypeScript
- Vite
- Material-UI
- Zustand
- Vitest

## Folder Structure

```
src/
├── features/
│   └── users/
│       ├── components/
│       │   ├── __tests__/          # Unit tests
│       │   ├── UserCard.tsx
│       │   ├── UserDetailsModal.tsx
│       │   ├── UserForm.tsx
│       │   └── UserList.tsx
│       ├── config/
│       │   └── formSchema.ts
│       ├── hooks/
│       │   ├── useUserCard.ts
│       │   ├── useUserForm.ts
│       │   └── useUserList.ts        
│       ├── types/
│       │   ├── components.types.ts
│       │   ├── form.types.ts
│       │   ├── hooks.types.ts
│       │   └── index.ts
│       └── index.ts
├── store/
│   ├── __tests__/
│   ├── types/
│   │   ├── index.ts
│   │   └── userStore.types.ts
│   └── userStore.ts
├── types/
│   └── user.types.ts
├── App.tsx
├── App.css
├── main.tsx
├── index.css
├── vite-env.d.ts
└── setupTests.ts

public/
└── users.json
```

## Development

```bash
npm run dev
```

The application will run at `http://localhost:5173`

## Build for Production

```bash
npm run build
```

Build output will be in the `dist` folder

## Testing

```bash
npm test              # Run tests
npm run test:ui       # Run tests with UI
```

## Environment Variables

Create a `.env` file (copy from `.env.example`):

```env
VITE_AVATAR_BASE_URL=https://pic
VITE_AVATAR_SIZE=200
```

