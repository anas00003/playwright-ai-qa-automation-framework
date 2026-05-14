# Playwright AI-assisted QA Automation Framework

A professional, public-safe Playwright TypeScript automation framework demonstrating QA automation best practices with AI-assisted testing workflows.

## Project Summary

This framework showcases modern QA automation techniques using Playwright and TypeScript. It implements the Page Object Model pattern, provides comprehensive test coverage for e-commerce flows, and demonstrates how AI can enhance QA processes. Perfect for demonstrating QA automation skills to potential clients or employers.

## Why This Project Matters

- **Professional Showcase**: Demonstrates enterprise-level QA automation architecture
- **AI Integration**: Shows how AI can accelerate test creation and maintenance
- **Best Practices**: Implements industry standards for maintainable automation
- **Portfolio Value**: Ready-to-present framework for freelance proposals

## Key Features

- ✅ **Page Object Model** - Clean, maintainable page abstractions
- ✅ **TypeScript** - Type-safe automation with IntelliSense support
- ✅ **Cross-Browser Testing** - Chromium, Firefox, and WebKit support
- ✅ **Comprehensive Reporting** - HTML reports with screenshots, traces, and videos
- ✅ **CI/CD Ready** - GitHub Actions workflow included
- ✅ **AI-Assisted QA** - Prompts and workflows for AI-enhanced testing
- ✅ **Environment Management** - Flexible configuration with dotenv
- ✅ **Test Data Management** - JSON-based test data with TypeScript types

## Tech Stack

- **Framework**: Playwright v1.60+
- **Language**: TypeScript 5.0+
- **Build Tool**: npm
- **CI/CD**: GitHub Actions
- **Reporting**: Playwright HTML Reporter
- **Environment**: Node.js 18+

## Framework Structure

```
playwright-ai-qa-automation-framework/
├── .github/workflows/          # CI/CD pipeline
├── docs/                       # Documentation
│   ├── AI_WORKFLOW.md         # AI-assisted QA processes
│   ├── FRAMEWORK_ARCHITECTURE.md  # Technical architecture
│   └── TEST_STRATEGY.md       # Testing approach
├── prompts/                    # AI prompt templates
├── src/
│   ├── fixtures/              # Test fixtures
│   ├── pages/                 # Page Object Model
│   ├── tests/                 # Test specifications
│   │   ├── smoke/            # Critical path tests
│   │   ├── regression/       # Feature tests
│   │   └── e2e/              # End-to-end flows
│   ├── types/                # TypeScript definitions
│   └── utils/                # Helper utilities
├── test-data/                 # Test data files
├── .env.example              # Environment template
├── playwright.config.ts      # Playwright configuration
└── README.md
```

## Test Coverage

### Smoke Tests (2 tests)
- Valid user login verification
- Invalid login error handling

### Regression Tests (3 tests)
- Add product to cart functionality
- Remove product from cart functionality
- Complete checkout process

### E2E Tests (2 tests)
- Full purchase flow from login to confirmation
- Multi-product purchase with logout

**Total: 7 comprehensive tests**

## AI-assisted QA Workflow

This framework includes AI prompt templates for:
- **Test Scenario Generation** - Automated test case creation
- **Automation Planning** - Framework design assistance
- **Bug Analysis** - Failure investigation support
- **Code Generation** - Page object and test script creation

See `docs/AI_WORKFLOW.md` for detailed AI integration processes.

## Setup Instructions

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/playwright-ai-qa-automation-framework.git
   cd playwright-ai-qa-automation-framework
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Environment setup** (optional)
   ```bash
   cp .env.example .env
   # Edit .env with your custom values
   ```

## Environment Variables

Create a `.env` file (or use defaults):

```env
BASE_URL=https://www.saucedemo.com/
VALID_USERNAME=standard_user
VALID_PASSWORD=secret_sauce
INVALID_USERNAME=locked_out_user
INVALID_PASSWORD=wrong_password
```

## Run Tests

### Basic test execution
```bash
npm test
```

### Run with browser visible
```bash
npm run test:headed
```

### Debug mode
```bash
npm run test:debug
```

### UI mode for test development
```bash
npm run test:ui
```

### View test report
```bash
npm run test:report
```

### List all tests
```bash
npm run test:list
```

### TypeScript check
```bash
npm run typecheck
```

## View Report

After test execution, view the HTML report:
```bash
npm run test:report
```

Reports include:
- Test execution summary
- Screenshots on failures
- Video recordings
- Trace files for debugging

## GitHub Actions CI

The framework includes a complete CI pipeline that:
- Runs on every push and pull request
- Executes TypeScript compilation checks
- Runs the full test suite across browsers
- Uploads test reports as artifacts
- Provides 30-day artifact retention

## Business Value

This framework demonstrates how QA automation can:

- **Reduce Manual Testing**: Automate repetitive regression testing
- **Improve Release Confidence**: Catch bugs before production deployment
- **Accelerate Feedback Cycles**: Fast execution in CI/CD pipelines
- **Enable Scalability**: Easy addition of new test scenarios
- **Support Continuous Delivery**: Reliable automated quality gates

## Freelance / Client Use Case

I specialize in building custom QA automation frameworks for:

- **SaaS Applications** - Admin dashboards, user portals
- **E-commerce Platforms** - Shopping flows, payment processing
- **Fintech Applications** - Secure transaction workflows
- **Healthcare Systems** - Patient management, compliance testing
- **Gaming Platforms** - User registration, gameplay flows

**Example Deliverables:**
- Complete test automation suite
- Page Object Model implementation
- CI/CD pipeline setup
- Comprehensive documentation
- Training and handover sessions

## Public Safety Note

This is a **public-safe demo framework** created using SauceDemo (https://www.saucedemo.com/), a public e-commerce testing site. It contains:

- ✅ Only demo website URLs and selectors
- ✅ Fake test data and user credentials
- ✅ No real company code or proprietary information
- ✅ No internal business logic or workflows
- ✅ No generated reports, screenshots, or traces

This framework is designed for portfolio demonstration and can be safely shared on GitHub or presented to clients.

## Author

**Anas Ahmad**  
QA Automation Engineer | Playwright | Selenium | API Testing | AI-assisted QA

Specializing in:
- End-to-end test automation
- Framework design and architecture
- CI/CD pipeline implementation
- AI-assisted QA processes
- Cross-browser testing strategies

*Contact: [Your contact information]*

---

*Built with ❤️ for QA automation excellence*