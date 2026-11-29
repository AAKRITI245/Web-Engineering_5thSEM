# Assignment 1.2 – Theory and Documentation

## 1. What is the difference between CSR, SSR, and SSG?

These are three ways of displaying web pages.

**A. CSR (Client-Side Rendering)**

- The browser creates and displays the webpage using JavaScript.
- The server sends the basic HTML and JavaScript files.
- React commonly uses CSR.

**Example:** Our React Frontend Lab project.

**B. SSR (Server-Side Rendering)**

- The server creates the webpage and sends it to the browser.
- The user receives the ready-made HTML page.
- It is useful for websites with frequently changing content.

**Example:** News websites.

**C. SSG (Static Site Generation)**

- Webpages are created before users visit the website.
- The same ready-made pages are served to visitors.
- It is useful for websites with mostly fixed content.

**Example:** Blog and documentation websites.

| CSR | SSR | SSG |
|---|---|---|
| Renders in browser | Renders on server | Generated before visiting |
| Uses JavaScript | Uses server processing | Uses pre-built HTML |
| Good for interactive apps | Good for dynamic websites | Good for static websites |

## 2. What is Hydration?

Hydration is the process of making an already displayed HTML page interactive using React.

For example:
1. The server sends HTML to the browser.
2. The browser displays the page.
3. React loads JavaScript.
4. Buttons and other elements become interactive.

**In simple words:** Hydration makes a server-rendered webpage work like a React application.

## 3. When should we avoid using Context API?

Context API is used to share data between different components.

But we should avoid using it when:

1. Data is needed in only one component.
2. We can easily pass data using props.
3. Data changes very frequently.
4. We don't need to share the data globally.

**Example:** In our project, we used Context API to share the theme and login information between components.

## 4. Why does React StrictMode sometimes execute effects twice?

React StrictMode helps developers find mistakes in their code.

In development mode, React may run an effect twice to check whether it works correctly.

For example:
- First, the effect runs.
- Then, its cleanup function runs.
- Finally, the effect runs again.

**Why is it useful?**

- Helps find coding mistakes.
- Checks whether cleanup functions work properly.
- Helps developers write better code.

This extra check happens in development mode, not in the same way in production.

## Conclusion

In this assignment, I learned how to create a React application using React Router, Context API, and custom hooks.

I also learned how to save data using localStorage, manage themes, create protected routes, and use useEffect for cleanup.

Overall, this assignment helped me understand the basic concepts of modern React development.
