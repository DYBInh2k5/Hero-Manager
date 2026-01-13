# Contributing to Hero Manager

🎉 Thank you for considering contributing to Hero Manager! 

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Issue Guidelines](#issue-guidelines)

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/Hero-Manager.git`
3. Add upstream remote: `git remote add upstream https://github.com/DYBInh2k5/Hero-Manager.git`

## Development Setup

### Prerequisites
- Node.js 18+
- npm 9+
- Angular CLI 17+

### Installation
```bash
cd Hero-Manager
npm install
ng serve
```

### Development Server
```bash
npm run dev  # Opens browser automatically
```

## How to Contribute

### 🐛 Bug Reports
- Use the bug report template
- Include steps to reproduce
- Add screenshots if applicable
- Specify browser and OS

### ✨ Feature Requests
- Use the feature request template
- Explain the use case
- Provide mockups if possible

### 🔧 Code Contributions
1. Check existing issues and PRs
2. Create an issue for discussion (for large changes)
3. Fork and create a feature branch
4. Make your changes
5. Add tests if applicable
6. Update documentation
7. Submit a pull request

## Pull Request Process

### Before Submitting
- [ ] Code follows our style guidelines
- [ ] Self-review completed
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No console errors
- [ ] Responsive design tested

### PR Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Manual testing completed
- [ ] Cross-browser testing

## Screenshots
(if applicable)
```

## Coding Standards

### TypeScript
- Use strict TypeScript
- Prefer interfaces over types
- Use meaningful variable names
- Add JSDoc comments for public methods

### Angular
- Follow Angular style guide
- Use OnPush change detection when possible
- Prefer signals over observables for simple state
- Use standalone components

### CSS
- Use CSS custom properties
- Follow BEM methodology
- Mobile-first responsive design
- Prefer CSS Grid and Flexbox

### File Structure
```
src/app/
├── components/
│   └── feature-name/
│       ├── feature-name.component.ts
│       ├── feature-name.component.html
│       └── feature-name.component.css
├── models/
├── services/
└── utils/
```

## Commit Guidelines

### Commit Message Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance

### Examples
```bash
feat(hero-form): add avatar upload functionality

Add ability to upload and display hero avatars
- Support for image files (jpg, png, gif)
- Image preview before saving
- Fallback to initials if no avatar

Closes #123
```

## Issue Guidelines

### Bug Report Template
```markdown
**Describe the bug**
A clear description of the bug.

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '....'
3. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
- OS: [e.g. iOS]
- Browser: [e.g. chrome, safari]
- Version: [e.g. 22]
```

### Feature Request Template
```markdown
**Is your feature request related to a problem?**
A clear description of the problem.

**Describe the solution you'd like**
A clear description of what you want to happen.

**Describe alternatives you've considered**
Alternative solutions or features.

**Additional context**
Add any other context or screenshots.
```

## Development Guidelines

### Testing
- Write unit tests for new features
- Maintain test coverage above 80%
- Test responsive design on multiple devices

### Performance
- Optimize images and assets
- Use lazy loading where appropriate
- Monitor bundle size

### Accessibility
- Use semantic HTML
- Add ARIA labels where needed
- Ensure keyboard navigation
- Test with screen readers

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- GitHub contributors page

## Questions?

Feel free to:
- Open an issue for discussion
- Join our community discussions
- Contact maintainers directly

Thank you for contributing! 🚀