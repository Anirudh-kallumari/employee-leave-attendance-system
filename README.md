# Employee Leave and Attendance Administration System

A full-stack HR Operations application built with **Angular**, **Spring Boot**, and **MySQL**.

## Tech Stack
- **Frontend:** Angular, Bootstrap 5, TypeScript
- **Backend:** Java 21, Spring Boot, Spring Data JPA, Hibernate
- **Database:** MySQL 8 (InnoDB)

## Project Structure
- `/hr-leave-system` — Spring Boot REST API backend
- `/hr-leave-ui` — Angular single-page frontend application

## Setup & Run Instructions

### 1. Database & Backend (`hr-leave-system`)
1. Open `hr-leave-system/src/main/resources/application.properties` and set your MySQL `username` and `password`.
2. Run `HrLeaveSystemApplication.java` (or `mvn spring-boot:run`).
3. Database `hr_leave_db` and all 5 tables (`department`, `employee`, `leave_type`, `leave_request`, `attendance`) are auto-created on startup. Server runs on `http://localhost:8080`.

### 2. Frontend (`hr-leave-ui`)
1. Navigate to `hr-leave-ui`:
   ```bash
   cd hr-leave-ui
   npm install
   ng serve
   ```
2. Open `http://localhost:4200` in your browser.

## REST API Endpoints
- `GET / POST / PUT / DELETE` `/api/departments`
- `GET / POST / PUT / DELETE` `/api/employees`
- `GET / POST / PUT / DELETE` `/api/leave-types`
- `GET / POST / PUT / DELETE` `/api/leave-requests`
- `GET / POST / PUT / DELETE` `/api/attendance`
-
