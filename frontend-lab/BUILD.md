# Build Analysis — Assignment 1.5

## 1. Before Optimization

| Asset | Size | Gzip |
|---|---:|---:|
| CSS | 22.80 kB | 5.01 kB |
| JavaScript | 308.33 kB | 96.62 kB |

## 2. After Optimization

| Chunk | Size | Gzip |
|---|---:|---:|
| React Vendor | 218.27 kB | 68.19 kB |
| Main JS | 51.83 kB | 17.83 kB |
| Query | 23.05 kB | 7.70 kB |
| Users | 8.20 kB | 3.24 kB |
| AddUserForm | 4.27 kB | 1.60 kB |
| UserDetail | 1.45 kB | 0.62 kB |
| Login | 0.69 kB | 0.45 kB |
| Home | 0.62 kB | 0.40 kB |
| useUsers | 0.51 kB | 0.37 kB |
| NotFound | 0.37 kB | 0.27 kB |

## 3. Chunk Map

- react-vendor: React and React DOM libraries.
- query: TanStack React Query.
- Users: Users page.
- AddUserForm: Lazy-loaded user form.
- Home: Home page.
- UserDetail: User details page.
- Login: Login page.
- NotFound: Not Found page.
- Main JS: Main application code.

## 4. Top 3 Largest Chunks

1. React Vendor — 218.27 kB
2. Main JS — 51.83 kB
3. Query — 23.05 kB

React libraries are separated into a vendor chunk for better caching. The main application code is smaller because routes and components are lazy-loaded.

## 5. Webpack Equivalent

Webpack can use entry points and SplitChunksPlugin to achieve similar code splitting.

```js
module.exports = {
  entry: "./src/main.jsx",
  output: {
    filename: "[name].[contenthash].js",
    clean: true,
  },
  optimization: {
    splitChunks: {
      chunks: "all",
    },
  },
};
```

## 6. Caching

Content-hashed filenames help browsers cache unchanged JavaScript files. When a file changes, its hash changes and the browser downloads the new version. Vendor chunks can remain cached even when application code changes.

## 7. Short Answers

**Q1. Why does Vite dev start faster than Webpack?**

Vite uses native ES modules and serves source files on demand instead of bundling the entire application before starting the development server.

**Q2. What does tree-shaking need from code?**

Tree-shaking works best with ES modules (`import` and `export`) because they allow static analysis of unused code.

**Q3. Why do vendor chunks help caching?**

Vendor chunks separate third-party libraries from application code. Libraries that do not change can remain cached when application code is updated.
