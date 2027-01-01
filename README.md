# Social Circle

A social network front end where people post, comment, share, follow each other and save posts for later.

**[Live site](https://social-circle-eta.vercel.app)**

![Social Circle login screen](docs/desktop.webp)

## Features

- Create, edit, delete, like, share and bookmark posts
- Comment on posts, and like, edit or delete comments
- Profiles, follow suggestions and saved posts
- Notifications with an unread count
- Sign-up and login, with guest and signed-in pages kept apart
- Responsive layout for phones and desktops

## Built with

React 19, TypeScript, Vite, TanStack Query, React Router, React Hook Form, Zod, Axios, Tailwind CSS and HeroUI.

The REST API is provided by Route Academy. This repository contains the front end.

## How it works

- **Server data:** 20 typed hooks in `src/Hooks` wrap the requests for posts, comments, likes, follows and profiles.
- **Keeping screens in sync:** after a change such as a like, TanStack Query invalidates the affected lists, so the feed, profile, saved posts and post page show the same state.
- **Authentication:** an Axios interceptor adds the token to each request.
- **Forms:** sign-up rules live in a Zod schema, and errors appear next to the field.

## Run it locally

```bash
git clone https://github.com/DevYoussef21/Social-Circle.git
cd Social-Circle
npm install
npm run dev
```

Then open the address shown in the terminal. No environment variables are needed.

## Next steps

- Optimistic updates, so a like responds before the server does
- Tests for the main flows

## Author

Youssef Wael: [GitHub](https://github.com/DevYoussef21), [LinkedIn](https://www.linkedin.com/in/youssef-wael-a25149392/)
