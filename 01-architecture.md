# 01 – Architecture

**Project:** UMIS Student Portal UI Redesign  
**Course:** BU-SEN 209  
**Team:** TEAM-oak  
**Assignment:** Week 5 – Layers & Steps → Architectural Layer  
**Member:** Member One

## 1. Architectural Layer and Step

### 1.1 Selected architectural layer

The proposed UMIS redesign is primarily implemented in the **Presentation Layer (Frontend Layer)** of the existing system.

The Presentation Layer is responsible for displaying information to students and allowing them to interact with the portal. It includes the dashboard, navigation menu, notification cards, registration stepper, theme controls, and responsive page layouts.

Although this assignment is for Backend Engineering, the project does not require replacing or redesigning the existing UMIS backend. Instead, the redesigned frontend communicates with the existing OpenBaraza/UMIS backend through its available data endpoints.

### 1.2 Position in the system architecture

The relevant flow is:

```text
Student
   |
   v
Presentation Layer
(HTML5, CSS3, JavaScript)
   |
   v
API / Integration Interface
(Existing UMIS endpoints; JSON/XML data)
   |
   v
Existing UMIS Application and Business Logic
   |
   v
Existing Database and University Records
```

The frontend requests information such as student profile details, CGPA, fee balances, registered credits, notifications, and registration status. The existing UMIS backend remains responsible for its established business rules, authentication, authorization, and access to stored records.

### 1.3 Architectural step

The project is at the **frontend presentation and backend-integration step** of the system architecture.

At this step, the team:
1. Builds the redesigned user interface using semantic HTML5, CSS3, and modular JavaScript.
2. Organizes the interface into reusable dashboard cards, navigation, notification, and registration components.
3. Connects those components to existing UMIS RESTful/data endpoints.
4. Reads the returned JSON or XML data and presents it in a clear, student-friendly format.
5. Maintains client-side interface state, such as the selected theme, collapsed sidebar, and temporary registration progress.
6. Tests the interface across desktop, tablet, and mobile screen sizes.

This step improves how students access and use existing services. It does not replace the underlying academic, financial, or registration processes.

## 2. Backend Components

The redesigned portal will rely on the following backend-related components and interfaces. The project reuses the existing UMIS backend wherever possible rather than creating duplicate business services.

### 2.1 Authentication and session component

- Uses the existing OpenBaraza/UMIS authentication process.
- Accepts the student's matriculation number and password through the existing login flow.
- Maintains the existing authentication tokens and secure session.
- Respects existing role-based access controls so students can only access records they are authorized to view.

**Responsibility:** Securely identify the student and preserve the existing session and access rules.

### 2.2 Student profile and academic data interface

- Retrieves student profile metadata.
- Supplies academic information such as CGPA, semester results, registered credits, and timetable data where supported by existing endpoints.
- Provides the data required by the dashboard summary cards.

**Responsibility:** Make existing student and academic information available to the presentation layer.

### 2.3 Finance data interface

- Retrieves fee statements, financial ledger balances, payment history, and current charges where the existing UMIS endpoints provide them.
- Supplies fee-clearance information for dashboard status cards.
- Supports contextual warnings when an existing financial hold prevents a student from proceeding.

**Responsibility:** Display current financial information without changing fee calculations or payment processing.

### 2.4 Registration data and state interface

- Reads the student's registration state and relevant status flags from the existing backend.
- Supplies information used by the five-step registration interface:
  1. Course Selection
  2. Commencement
  3. Finance Statement
  4. Select Payments
  5. Current Charges
- Allows the frontend to show completed, active, and locked/pending steps based on the available backend state.

**Responsibility:** Present the registration process in the correct sequence. The frontend must not independently override the university's registration rules.

### 2.5 Notification and announcement interface

- Retrieves announcements and institutional notices from existing UMIS data sources.
- Provides information such as announcement content, sender, and timestamp where available.
- Supports the redesigned notification feed, including priority labels for urgent security notices and registration deadlines.
- Uses frontend sanitization and parsing to handle legacy announcement content, including old HTML table formatting.

**Responsibility:** Make institutional notices easier to read while preserving their original information.

### 2.6 Online examination interface

- Provides the existing route or endpoint used to access online examination services.
- Displays an accessible Online Exam shortcut on the dashboard.
- Respects existing authentication and financial-clearance restrictions.

**Responsibility:** Give students a convenient entry point to the existing examination service, not create a new examination engine.

### 2.7 API integration and data-binding component

- Connects the frontend components to the existing OpenBaraza/UMIS endpoints.
- Handles JSON/XML responses and maps the returned information to the correct dashboard cards and registration states.
- Handles unsuccessful requests and slow responses.
- Displays skeleton loading placeholders when data takes longer than expected to arrive.
- Avoids exposing protected student information to unauthorized users.

**Responsibility:** Provide communication between the redesigned interface and existing UMIS services.

### 2.8 Client-side interface state component

The PRD specifies client-side session storage for temporary interface preferences and states, including:

- Light or Dark theme selection.
- Sidebar collapsed or expanded state.
- Temporary progress information between registration steps.

**Responsibility:** Preserve the student's interface preferences during the active session. This is frontend state management, not a replacement for permanent backend records.

## 3. Technology Choices and Reasons

The project uses lightweight web technologies that support responsive design, accessibility, and integration with the existing UMIS platform.

| Technology | Purpose | Reason for selection |
|---|---|---|
| HTML5 | Page structure and content | Semantic elements improve organization, accessibility, and browser compatibility. |
| CSS3 | Styling and responsive layouts | Flexbox and CSS Grid support the desktop, tablet, and mobile layouts described in the PRD. |
| JavaScript | Interactions and application logic in the browser | Supports the interactive registration stepper, sidebar, theme toggle, data handling, and dashboard updates. |
| RESTful API endpoints | Frontend-to-backend communication | Allow the redesigned interface to retrieve existing UMIS data without rebuilding the backend. |
| JSON/XML | Data exchange formats | The PRD identifies these as the formats returned by existing UMIS endpoints. |
| Session Storage | Temporary client-side state | Supports interface preferences and temporary progress during an active session. |
| SVG icons | Interface icons | Lightweight vector icons help maintain a clear interface without adding heavy image assets. |

### 3.1 Why HTML5?

HTML5 provides the structural foundation for the portal. Semantic elements make the interface easier to organize and improve accessibility for students using different devices and browsers.

### 3.2 Why CSS3?

CSS3 allows the team to create the visual design system specified in the PRD. Flexbox and CSS Grid will be used to arrange dashboard cards, the sidebar, and notification panels. Responsive media queries will adapt the layout to the required breakpoints:

- **Desktop:** 1200px and above.
- **Tablet:** 768px to 1199px.
- **Mobile:** Below 768px.

CSS3 also supports the Light and Dark themes, rounded cards, spacing, typography, and status colors.

### 3.3 Why JavaScript?

JavaScript provides the interaction needed for the redesigned portal. It will control the collapsible navigation, theme toggle, registration stepper, notification presentation, and communication with backend endpoints.

It also allows the interface to respond to loading delays and errors without leaving students with blank or broken dashboard sections.

### 3.4 Why use the existing UMIS API endpoints?

Reusing existing endpoints avoids unnecessary duplication of university business logic. The current backend already handles student records, financial information, academic data, registration, and authentication.

The frontend can therefore focus on presenting that information more clearly while maintaining the existing backend's security and operational rules.

### 3.5 Why use Session Storage?

Session Storage is suitable for temporary interface states such as the selected theme and sidebar position during an active session. It is lightweight and does not require changes to the UMIS database.

Permanent academic, financial, and registration records will continue to be managed by the existing backend.

## 4. Architectural Considerations

The architecture must satisfy the following requirements from the PRD:

- **Security:** Preserve existing OpenBaraza authentication tokens, HTTPS encryption, and role-based access controls.
- **Performance:** Keep dashboard assets, icons, and stylesheets lightweight, with a target loading time below 1.5 seconds on standard campus Wi-Fi and 4G.
- **Accessibility:** Aim for WCAG 2.1 Level AA, including a minimum 4.5:1 text contrast ratio and keyboard navigation.
- **Compatibility:** Support modern Chrome, Firefox, Safari, and Edge browsers across Windows, macOS, Android, and iOS.
- **Responsiveness:** Ensure the dashboard and registration workflow work on desktop, tablet, and mobile screens.
- **Error handling:** Show loading placeholders during slow requests and clear messages when data cannot be retrieved.
- **Data integrity:** Do not change existing grading algorithms, fee calculations, payment providers, database schemas, or ERP business logic.

## 5. Scope and Limitations

### In scope

- Redesigning the student dashboard and its summary cards.
- Building the responsive sidebar and navigation.
- Presenting announcements as prioritized notification cards.
- Implementing the five-step registration progress interface.
- Adding Light and Dark viewing modes.
- Integrating the frontend with existing UMIS data endpoints.

### Out of scope

- Changing the UMIS database schema or SQL queries.
- Replacing the existing OpenBaraza backend.
- Changing university fee calculations or payment gateway providers.
- Changing academic grading algorithms.
- Redesigning staff-only or lecturer grading portals.

## 6. Conclusion

The UMIS Student Portal redesign is primarily a **Presentation Layer project**, with an API/integration interface connecting the new frontend to the existing UMIS backend. HTML5, CSS3, and JavaScript are selected because they provide the structure, responsive styling, and interactive functionality required by the PRD while keeping the implementation lightweight.

The backend components described in this document are existing UMIS services and data interfaces that the redesigned frontend will consume. Reusing them preserves the university's existing authentication, records, and business rules while improving the student experience.
