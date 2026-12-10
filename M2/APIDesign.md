
# M2 - API Design

## Objective

Design an API that allows the frontend to retrieve classes
and assignments from the backend database.

The dropdown menus will no longer use hardcoded data.

## Proposed API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/classes | Get all active classes |
| GET | /api/classes/{class_id}/assignments | Get active assignments by class |
| POST | /api/classes | Add a new class |
| POST | /api/classes/{class_id}/assignments | Add a new assignment |

## 1. Get All Classes

### Request

GET /api/classes

No request body is required.

### Response - 200 OK

```json
[
    {
        "id": "cpw-152",
        "title": "Database Systems"
    },
    {
        "id": "cpw-219",
        "title": "Web Development"
    },
    {
        "id": "cpw-245",
        "title": "Data Structures"
    }
]
```

The frontend uses this response to populate
the Class dropdown menu.

## 2. Get Assignments by Class ID

### Request

GET /api/classes/cpw-152/assignments

### Response - 200 OK

```json
[
    {
        "id": "sql-joins",
        "title": "SQL Joins",
        "class_id": "cpw-152"
    },
    {
        "id": "sql-queries",
        "title": "SQL Queries",
        "class_id": "cpw-152"
    }
]
```

The backend returns only the active assignments
that belong to the selected class.

## 3. Add a New Class

### Request

POST /api/classes

### Request Body

```json
{
    "id": "cpw-600",
    "title": "Math",
    "is_active": true
}
```

### Response - 201 Created

```json
{
    "id": "cpw-600",
    "title": "Math",
    "is_active": true
}
```

The backend validates the data and saves
the new class in the database.

## 4. Add a New Assignment

### Request

POST /api/classes/cpw-600/assignments

### Request Body

```json
{
    "id": "probability",
    "title": "Probability",
    "is_active": true
}
```

### Response - 201 Created

```json
{
    "id": "probability",
    "title": "Probability",
    "class_id": "cpw-600",
    "is_active": true
}
```

The backend checks if the class exists and saves
the assignment with the correct Class ID.

The assignment must have a matching assignment file
before it becomes available to students.

## API Error Handling

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Data created successfully |
| 400 | Invalid request |
| 401 | Authentication required |
| 403 | Access denied |
| 404 | Class not found |
| 409 | Duplicate ID |
| 500 | Internal server error |

If a valid class has no assignments,
the API returns 200 OK with an empty JSON array.

## Security

- Students can retrieve available classes and assignments.
- Only authorized instructors or administrators can add data.
- The backend must validate all IDs and input data.
- The frontend must not access the database directly.

## Advantages

- No need to change frontend code to add new classes.
- Instructors can manage data from the backend.
- The frontend receives updated information.
- The API separates the frontend from the database.

## Disadvantages

- The frontend depends on the API.
- Network or database problems can affect the dropdowns.
- Authentication and authorization are required.

## Scope

This is an API design proposal only.

No API implementation is required.

The existing Chat Completion API, interceptor,
and Ollama workflow will remain unchanged.

The GET endpoints are the main M2 requirements.
The POST endpoints are proposed for instructor data management.
