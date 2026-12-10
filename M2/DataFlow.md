
# M2 - Algorithm and Data Flow

## Objective

Explain how the frontend communicates with the backend
to populate the class and assignment dropdown menus
dynamically.

## System Architecture

```mermaid
flowchart LR
    A[Student] --> B[Frontend - Svelte]
    B <-->|HTTP and JSON| C[Backend API]
    C <-->|Database Queries| D[(Database)]
```

## Algorithm

### Step 1 - Load Classes

1. The student opens Rubber Duck.
2. The frontend sends GET /api/classes.
3. The backend requests active classes from the database.
4. The database returns the classes.
5. The API returns a JSON response.
6. The frontend populates the Class dropdown.

### Step 2 - Load Assignments

1. The student selects a class.
2. The frontend clears the previous assignment selection.
3. The frontend sends the selected Class ID to the API.
4. The backend retrieves active assignments for that class.
5. The API returns a JSON response.
6. The frontend populates the Assignment dropdown.
7. The student selects an assignment.

### Step 3 - Start Chat

1. The student enters a question.
2. The existing chat workflow receives the Class ID,
   Assignment ID, and question.
3. The existing interceptor handles the assignment context.
4. The existing AI workflow continues without changes.
5. The class and assignment selections remain locked
   after the chat starts.

## Algorithm Flowchart

```mermaid
flowchart TD
    A([Start]) --> B[Student opens Rubber Duck]
    B --> C[GET /api/classes]
    C --> D{Request successful?}

    D -->|No| E[Show error and allow retry]
    E --> C

    D -->|Yes| F{Classes available?}
    F -->|No| G[Show no classes available]
    F -->|Yes| H[Populate Class dropdown]

    H --> I[Student selects a class]
    I --> J[Reset previous assignment]
    J --> K[Request assignments by Class ID]

    K --> L{Request successful?}
    L -->|No| M[Show error and allow retry]
    M --> K

    L -->|Yes| N{Assignments available?}
    N -->|No| O[Show no assignments available]
    O --> I

    N -->|Yes| P[Populate Assignment dropdown]
    P --> Q[Student selects an assignment]
    Q --> R[Student sends a question]
    R --> S[Existing Chat Completion workflow]
    S --> T[Lock class and assignment selection]
    T --> U([Continue chat])
```

## Sequence Diagram

```mermaid
sequenceDiagram
    actor Student
    participant F as Frontend
    participant A as Backend API
    participant D as Database

    Student->>F: Open Rubber Duck
    F->>A: GET /api/classes
    A->>D: Retrieve active classes
    D-->>A: Classes
    A-->>F: JSON response
    F-->>Student: Display Class dropdown

    Student->>F: Select Database Systems
    F->>A: GET /api/classes/cpw-152/assignments
    A->>D: Retrieve assignments by Class ID
    D-->>A: SQL Joins and SQL Queries
    A-->>F: JSON response
    F-->>Student: Display Assignment dropdown
```

## Instructor Data Management

```mermaid
flowchart TD
    A[Authorized Instructor] --> B[Submit class or assignment]
    B --> C[POST Request]
    C --> D[Backend API]
    D --> E{Valid data?}
    E -->|No| F[Return error response]
    E -->|Yes| G[(Save to Database)]
    G --> H[Return 201 Created]
    H --> I[Data available on next GET request]
```

## Frontend Behavior

- Show a loading message while retrieving data.
- Disable the Assignment dropdown until a class is selected.
- Clear the previous assignment when the class changes.
- Ignore outdated responses when the student changes classes.
- Display an error message if a request fails.
- Display a message if no assignments are available.
- Preserve the existing selection locking behavior.

## Existing Chat Workflow

The new API is only responsible for retrieving and
managing classes and assignments.

The existing Chat Completion API, interceptor,
assignment files, and Ollama workflow remain unchanged.

## Scope

This document describes the proposed system design.

No implementation is required for M2.
