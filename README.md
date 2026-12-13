\# Employee Leave Management System



A full-stack web application designed to simplify employee leave management through a centralized platform for employees and administrators.



The application allows employees to apply for leave and track their requests while administrators can review, approve, and reject leave applications.



\## Features



\### Employee

\- Employee registration and login

\- Personalized dashboard

\- Apply for leave

\- View leave history

\- Track leave application status

\- Filter leave requests



\### Administrator

\- Admin dashboard

\- View employee leave requests

\- Approve or reject leave applications

\- Filter leave applications

\- Monitor leave statistics



\### Additional Features

\- Role-based navigation

\- Protected routes

\- Session expiration handling

\- Form validation

\- Responsive user interface

\- Toast notifications

\- Centralized state management

\- Global exception handling



\## Tech Stack



| Layer | Technologies |

|-------|-------------|

| Frontend | React.js, Vite, Bootstrap |

| State Management | Redux Toolkit |

| Backend | Java 17, Spring Boot |

| Security | Spring Security |

| Database | MySQL |

| ORM | Spring Data JPA, Hibernate |

| API Communication | Axios, REST APIs |

| Build Tools | Maven, npm |

| API Testing | Postman |



\## System Architecture



React Frontend → REST APIs → Spring Boot → Spring Data JPA → MySQL



\## Project Structure



```text

Employee-Leave-Management-System/

├── backend/

│   ├── src/

│   ├── .mvn/

│   ├── pom.xml

│   └── mvnw

├── frontend/

│   ├── src/

│   ├── public/

│   ├── package.json

│   └── vite.config.js

├── .gitignore

└── README.md

```



\## Installation and Setup



\### Prerequisites



\- Java 17

\- Node.js and npm

\- MySQL

\- Git



\### 1. Clone the repository



```bash

git clone https://github.com/YOUR\_USERNAME/Employee-Leave-Management-System.git

cd Employee-Leave-Management-System

```



\### 2. Create the database



```sql

CREATE DATABASE leave\_management;

```



\### 3. Configure the backend



Navigate to:



```text

backend/src/main/resources/

```



Copy `application-example.properties` and rename the copy

to `application.properties`.



Update the MySQL credentials.



```properties

spring.datasource.url=jdbc:mysql://localhost:3306/leave\_management

spring.datasource.username=YOUR\_MYSQL\_USERNAME

spring.datasource.password=YOUR\_MYSQL\_PASSWORD

```



\### 4. Run the backend



On Windows, from the repository root:



```powershell

cd backend

.\\mvnw.cmd spring-boot:run

```



Backend URL: http://localhost:8080



\### 5. Run the frontend



Open another terminal from the repository root.



```bash

cd frontend

npm install

npm run dev

```



Open the URL displayed in the terminal.



\## Future Enhancements



\- Email notifications

\- Leave balance management

\- Password recovery

\- Downloadable leave reports

\- Holiday calendar integration

\- Cloud deployment



\## Author



\*\*Anushka Sandeep Jannawar\*\*



B.E. Electronics and Telecommunication Engineering  

Pune Institute of Computer Technology (PICT)

