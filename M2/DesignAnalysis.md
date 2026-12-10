
# M2 - Design Analysis

## Objective

Analyze our proposed system design and explain
why we made these technical decisions.

## M1 vs M2

| Feature | M1 | M2 |
|---|---|---|
| Data storage | Hardcoded in frontend | Database |
| Class selection | Static data | Dynamic data |
| Assignment selection | Frontend filtering | Backend filtering |
| Adding a class | Change frontend code | Add database record |
| Adding an assignment | Change frontend code | Add database record and prepare assignment file |
| Chat Completion API | Existing workflow | No changes |
| Ollama | Existing workflow | No changes |

## 1. Why a Relational Database?

We chose a relational database because classes
and assignments have a one-to-many relationship.

One class can have many assignments.
Each assignment belongs to one class.

Primary keys and foreign keys help us maintain
valid relationships between the data.

### Advantages

- Data is stored permanently.
- Easy to organize classes and assignments.
- Easy to add and update information.
- Foreign keys help maintain data integrity.

### Disadvantages

- Requires database maintenance.
- Requires a database connection.
- Database failures can affect the application.

## 2. Why Use an API?

We chose an API because the frontend should not
communicate directly with the database.

The backend handles database requests, validation,
security, and JSON responses.

### Advantages

- Separates frontend and backend responsibilities.
- Provides better control over database access.
- Makes the frontend easier to maintain.
- Allows instructors to manage data without
  changing the frontend code.

### Disadvantages

- Requires additional API endpoints.
- Network requests can take time.
- API failures can affect the dropdown menus.

## 3. Why Use Two GET Endpoints?

GET /api/classes

GET /api/classes/{class_id}/assignments

We chose two GET endpoints because the frontend
only needs assignments for the selected class.

This avoids loading every assignment when
the application starts.

### Advantages

- Less unnecessary data.
- Simple frontend logic.
- Easier to support more classes and assignments.

### Disadvantages

- Requires an additional request when
  the student selects a class.
- The student may experience a short loading time.

## 4. Alternative Solutions

| Solution | Advantages | Disadvantages |
|---|---|---|
| Hardcoded data | Simple | Requires code changes |
| JSON file | Easy to store and read | Harder to manage concurrent updates |
| NoSQL database | Flexible structure | Relationships require additional care |
| Relational database | Clear relationships and data integrity | Requires database maintenance |

We prefer a relational database because
it fits our class and assignment relationship.

## 5. Possible Challenges and Solutions

| Challenge | Proposed Solution |
|---|---|
| Database unavailable | Display an error and allow retry |
| Duplicate IDs | Use unique primary keys |
| Invalid Class ID | Validate the ID in the backend |
| No assignments available | Display an empty state |
| Unauthorized changes | Use role-based access control |
| Missing assignment file | Validate before making the assignment active |
| Slow API response | Display a loading message |
| Student changes class | Reset the selected assignment |
| Outdated API response | Ignore responses for previously selected classes |

## 6. Scalability

In M1, adding more classes and assignments
requires changes to the frontend code.

In M2, instructors can add more records
to the database without changing the frontend.

If the application grows, we can consider:

- Database indexes.
- Caching.
- Pagination.
- Better monitoring and error logging.

These improvements are not required
for the initial M2 design.

## 7. Security

- Students can retrieve available data.
- Only authorized instructors or administrators
  can manage classes and assignments.
- The backend validates all input data.
- The frontend cannot access the database directly.

## 8. Impact on M1

Our proposed design only changes how classes
and assignments are loaded into the dropdown menus.

The following components remain unchanged:

- Chat Completion API.
- Existing interceptor.
- Assignment Markdown files.
- Ollama workflow.
- Class and assignment selection locking.

We will preserve compatible Class IDs
and Assignment IDs.

New assignments must have the required assignment
files before students can use them.

## Conclusion

Our M2 design makes the application easier
to maintain and manage.

Instructors can manage classes and assignments
without changing the frontend code.

The frontend retrieves data through the API,
and the backend communicates with the database.

This is a system design proposal only.
No implementation is required.
