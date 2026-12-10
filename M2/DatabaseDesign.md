
# M2 - Database Design

## Objective

Store classes and assignments in a database instead of
hardcoding them in the frontend.

## Proposed Database

We propose using a relational database because one class
can have many assignments.

## Classes Table

| Column | Data Type | Constraint |
|---|---|---|
| id | String | Primary Key |
| title | String | Required |
| is_active | Boolean | Required |

### Sample Data

| id | title | is_active |
|---|---|---|
| cpw-152 | Database Systems | true |
| cpw-219 | Web Development | true |
| cpw-245 | Data Structures | true |

## Assignments Table

| Column | Data Type | Constraint |
|---|---|---|
| id | String | Primary Key |
| title | String | Required |
| class_id | String | Foreign Key |
| is_active | Boolean | Required |

### Sample Data

| id | title | class_id | is_active |
|---|---|---|---|
| sql-joins | SQL Joins | cpw-152 | true |
| sql-queries | SQL Queries | cpw-152 | true |
| mvc-project | MVC Project | cpw-219 | true |
| model-binding | Model Binding | cpw-219 | true |
| arrays | Arrays | cpw-245 | true |
| sorting | Sorting | cpw-245 | true |

## Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    CLASSES ||--o{ ASSIGNMENTS : contains

    CLASSES {
        string id PK
        string title
        boolean is_active
    }

    ASSIGNMENTS {
        string id PK
        string title
        string class_id FK
        boolean is_active
    }
```

## Relationship

One class can have many assignments.
Each assignment belongs to one class.

The class_id is a foreign key that connects
an assignment to the correct class.

## Data Management

Instructors should be able to:

- Add new classes.
- Add new assignments.
- Update existing information.
- Activate or deactivate classes and assignments.

Only authorized instructors or administrators
should be able to manage this data.

## Data Validation

- Class IDs must be unique.
- Assignment IDs must be unique.
- Each assignment must have a valid Class ID.
- Only active classes and their active assignments
  should appear in the dropdown menus.
- Assignment IDs must match the existing assignment
  files used by the chat workflow.

## Advantages

- No more hardcoded classes and assignments.
- Easy to add new data.
- Easier to maintain.
- Data remains stored after the application closes.

## Disadvantages

- Requires database maintenance.
- Requires security and access control.
- Database connection problems can affect the dropdowns.

## Scope

This is a proposed database design only.

No database implementation is required for M2.

The existing Chat Completion API, interceptor,
and Ollama workflow remain unchanged.
