# 🤝 Contributing Guidelines

Thank you for contributing to the project! Please follow these guidelines to keep the codebase clean, consistent, and maintainable.

---

## ✏️ Commit Message

Follow the [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) specification.

### Format:

```
<type>[optional scope]: <description>
```

### Common Commit Types:

- `feat`: New feature
- `fix`: Bug fix
- `docs`, `style`, `refactor`, `test`, `chore`, `perf`, `ci`: Documentation, formatting, optimization, testing, maintenance, performance, CI/CD changes

### Examples:

```
feat: add login functionality
fix: fix crash when loading user
refactor: optimize data handling function
feat!: change userId data type
BREAKING CHANGE: userId changed from int to UUID
```

---

## 📁 File & Folder Naming

- Use **kebab-case** for all file and folder names

✅ `user-profile/`, `admin-header/`, `auth-service.js`  
❌ `UserProfile/`, `user_profile/`, `Auth Service.js`

---

## 🌐 API & Route Structure

- Follow **RESTful** conventions
- Use **plural nouns** for resource names

✅ `/users/:userId`, `/projects/:projectId/tasks`  
❌ `/user/:user_id`, `/project/:projectId/task`

---

## 🧱 Data Models & API Types

We **recommend** using **type** to define all models and API-related structures, and to **name them consistently** with the backend models.

✅Recommended:

```ts
type User = { id: string; name: string };
```

❌ Not recommended:

```ts
class User { ... }

interface User { ... }
```

---

## 🔍 Code Review Process

1. Create a feature branch from develop `feature/feature-name`
2. Submit pull request to develop
3. At least 1 reviewer approval required
4. Thorough testing in develop before merging to main

```
feature/* → develop → (test & validate) → main
```
