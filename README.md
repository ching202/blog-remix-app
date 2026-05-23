# Blog Remix App

This project is a multi-page blog application built using React Router.

## Features

- Home page with blog posts
- About page
- Dynamic post pages
- Navigation layout
- useParams for dynamic routing
- useNavigate for navigation button
- Error handling for invalid posts

## Routes

- `/` → Home page
- `/about` → About page
- `/post/:postId` → Dynamic blog posts

## How to Run

```bash
npm install
npm run dev
```

## Test Cases

### Normal Cases
1. Home page displays all blog posts.
2. Clicking a blog post opens the correct page.
3. About page loads correctly.

### Edge Cases
1. `/post/999` shows Post Not Found.
2. Invalid post IDs display an error message.
3. Return to Feed button navigates back home.