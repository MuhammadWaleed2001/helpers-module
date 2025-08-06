# @ilmversity/helpers

Shared utility functions for Ilmversity educational management system.

## Installation

```bash
npm install @ilmversity/helpers
```

## Usage

```typescript
import { 
  formatDate, 
  hasPermission, 
  getTenantName,
  isAdmin 
} from '@ilmversity/helpers'

// Format a date
const formattedDate = formatDate(new Date(), 'YYYY-MM-DD')

// Check permissions
if (hasPermission('MODULE_USER_MANAGER')) {
  // User has permission
}

// Get tenant information
const tenant = getTenantName()

// Check user role
if (isAdmin()) {
  // User is admin
}
```

## Available Functions

### Core Utilities
- `emailIsValid()` - Validates email format
- `formatDate()` - Formats dates
- `formatTime()` - Formats time
- `toTitleCase()` - Converts to title case
- `sanitizeHTML()` - Sanitizes HTML content

### Authentication
- `hasPermission()` - Checks user permissions
- `isAdmin()` - Checks if user is admin
- `isTeacher()` - Checks if user is teacher
- `isStaff()` - Checks if user is staff
- `isStudent()` - Checks if user is student
- `isParent()` - Checks if user is parent

### Multi-Tenant
- `getTenantName()` - Gets current tenant name
- `getTenantDomain()` - Gets tenant domain
- `getTenantLogo()` - Gets tenant logo
- `getTenantCustomImage()` - Gets tenant custom image

### Business Logic
- `getClassesList()` - Gets list of classes
- `getSubjectsList()` - Gets list of subjects
- `getAttendanceStatusString()` - Gets attendance status
- `getInvoiceStatus()` - Gets invoice status

### Environment
- `getAppEnv()` - Gets app environment
- `isDevEnv()` - Checks if development environment
- `isProdEnv()` - Checks if production environment
- `isAIEnvironment()` - Checks if AI environment

## Development

```bash
# Install dependencies
npm install

# Build the package
npm run build

# Run tests
npm test

# Run linting
npm run lint

# Format code
npm run format
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

MIT 