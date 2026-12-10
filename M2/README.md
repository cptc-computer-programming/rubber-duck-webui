
# M2 - Dynamic Class and Assignment Selection

## Project: Rubber Duck AI

## Background

In M1, we hardcoded classes and assignments in the frontend.
Students can select a class and an assignment before starting a chat.

The problem is that developers need to change the frontend code
every time an instructor wants to add a new class or assignment.

## M2 Objective

In M2, we propose a system that stores classes and assignments
in a database.

The frontend will use an API to retrieve the data from the
backend and populate the dropdown menus dynamically.

## Proposed Architecture

Student Interface <--> Backend API <--> Database

## System Design Documentation

1. [Database Design](DatabaseDesign.md)
2. [API Design](APIDesign.md)
3. [Algorithm and Data Flow](DataFlow.md)
4. [Design Analysis](DesignAnalysis.md)

## Team Members

- Francis Sengele
- Zac
- Ivanna

## Project Requirements

- [ ] Design the database structure.
- [ ] Define the relationship between classes and assignments.
- [ ] Design API routes, requests, and JSON responses.
- [ ] Create a system diagram.
- [ ] Explain the algorithm and data flow.
- [ ] Analyze advantages and disadvantages.
- [ ] Prepare the group presentation.

## Scope

This project is about system design only.

No implementation is required.

The existing Chat Completion API, interceptor, and Ollama
workflow will remain unchanged.


