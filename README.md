# React Component Library

Production-ready React component library with Storybook, TypeScript, and comprehensive testing.

![React](https://img.shields.io/badge/React-18-61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6) ![Storybook](https://img.shields.io/badge/Storybook-7.6-FF4785)

## 🚀 Features

- **50+ Components** - Buttons, Forms, Modals, Tables, Charts
- **Design Tokens** - Consistent theming with CSS variables
- **Accessibility** - WCAG 2.1 AA compliant
- **Documentation** - Interactive Storybook docs
- **Testing** - 95%+ test coverage with Jest & Testing Library
- **Tree Shakable** - Import only what you need

## 📊 Key Metrics

| Metric | Value |
|--------|-------|
| Bundle Size | <50KB gzipped |
| Components | 50+ |
| Test Coverage | 95%+ |
| Lighthouse A11y | 100 |

## 🛠 Tech Stack

- **Framework**: React 18, TypeScript 5
- **Styling**: TailwindCSS, CSS Modules
- **Docs**: Storybook 7
- **Testing**: Jest, React Testing Library
- **Build**: Rollup, ESBuild

## 📁 Project Structure

```
react-component-library/
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.test.tsx
│   │   │   ├── Button.stories.tsx
│   │   │   └── Button.module.css
│   │   ├── Input/
│   │   ├── Modal/
│   │   ├── Table/
│   │   └── index.ts
│   ├── hooks/
│   ├── utils/
│   └── index.ts
├── .storybook/
├── package.json
└── rollup.config.js
```

## 🔧 Quick Start

```bash
# Install the library
npm install @darshmenon/component-library

# Use in your app
import { Button, Modal, Input } from '@darshmenon/component-library';

function App() {
  return (
    <Button variant="primary" size="lg">
      Click me
    </Button>
  );
}
```

## 📦 Component Examples

### Button
```tsx
<Button 
  variant="primary" | "secondary" | "outline" | "ghost"
  size="sm" | "md" | "lg"
  loading={boolean}
  disabled={boolean}
  leftIcon={<Icon />}
>
  Button Text
</Button>
```

### Modal
```tsx
<Modal 
  isOpen={isOpen} 
  onClose={handleClose}
  size="sm" | "md" | "lg" | "full"
>
  <Modal.Header>Title</Modal.Header>
  <Modal.Body>Content</Modal.Body>
  <Modal.Footer>
    <Button onClick={handleClose}>Close</Button>
  </Modal.Footer>
</Modal>
```

## 👤 Author

**Darsh Menon** - [GitHub](https://github.com/darshmenon)
