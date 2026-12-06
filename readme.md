# CivicTrack – Public Issue Reporting and Resolution Platform

CivicTrack is a full-stack web application designed to simplify the process of reporting, tracking, and managing public infrastructure issues. It provides a centralized platform where citizens can report problems in their local communities, monitor complaint progress, and explore publicly reported issues.

The platform also provides administrators with tools to verify complaints, assign them to appropriate departments, update their status, and monitor resolution progress.

## Project Objectives

- Provide a simple and accessible platform for reporting public issues.
- Enable citizens to track the progress of their submitted complaints.
- Improve transparency in complaint management and resolution.
- Help administrators organize and manage complaints efficiently.
- Maintain a centralized database of reported public issues.

## Key Features

- User registration and secure login.
- Role-based access for Citizens and Administrators.
- Public issue reporting with category, description, location, and image upload.
- Automatic generation of unique complaint IDs.
- Complaint tracking with status updates.
- Public complaint exploration with search and filters.
- Administrative complaint verification and department assignment.
- Complaint statistics and resolution monitoring.

## Website Structure – Five Main Pages

| Page No. | Page Name                   | Description                                                                                            |
| -------- | --------------------------- | ------------------------------------------------------------------------------------------------------ |
| 1        | Login / Registration        | Allows users to register, log in, and access the platform based on their roles.                        |
| 2        | Home / Dashboard            | Displays complaint statistics, recent activities, categories, and an overview of the platform.         |
| 3        | Report an Issue             | Enables citizens to submit complaints with descriptions, categories, locations, and supporting images. |
| 4        | My Reports / Explore Issues | Allows citizens to track their complaints and explore publicly available complaints.                   |
| 5        | Admin Management            | Enables administrators to verify complaints, assign departments, update statuses, and manage users.    |

## Complaint Status Workflow

Each complaint progresses through the following stages:

1. **Pending** – Complaint submitted and awaiting verification.
2. **Verified** – Complaint reviewed and approved by the administrator.
3. **In Progress** – Complaint assigned to the responsible department for action.
4. **Resolved** – Reported issue has been addressed.

## Technology Stack

| Technology   | Purpose                                 |
| ------------ | --------------------------------------- |
| React.js     | Frontend development and user interface |
| HTML5        | Web page structure                      |
| CSS3         | Styling and responsive design           |
| JavaScript   | Frontend functionality                  |
| Node.js      | Backend runtime environment             |
| Express.js   | Backend API development                 |
| MongoDB      | Database for storing application data   |
| Mongoose     | MongoDB object data modeling            |
| JWT          | User authentication and authorization   |
| bcrypt       | Password hashing                        |
| Cloudinary   | Image storage and management            |
| Postman      | API testing                             |
| Git & GitHub | Version control and project hosting     |

## Database Design

CivicTrack uses MongoDB to store and manage application data through the following collections:

| Collection        | Description                                                                   |
| ----------------- | ----------------------------------------------------------------------------- |
| **Users**         | Stores user details, email, encrypted password, and role.                     |
| **Issues**        | Stores complaint details, category, description, location, image, and status. |
| **Departments**   | Stores department names and related information.                              |
| **Notifications** | Stores complaint updates and notification details for users.                  |

## Application Workflow

1. Users register or log in to the application.
2. Citizens access the dashboard and view complaint statistics.
3. Citizens submit public issues through the reporting page.
4. Complaint information is stored in the MongoDB database.
5. Citizens monitor their submitted complaints through the tracking page.
6. Administrators review, verify, and assign complaints to departments.
7. Administrators update complaint statuses as the issues progress.
8. Citizens receive updates and can monitor the resolution process.

## User Roles

**Citizen**

- Register and log in.
- Submit public issue reports.
- Track submitted complaints.
- Explore publicly available complaints.
- View complaint status and resolution updates.

**Administrator**

- Access the administrative dashboard.
- Review and verify submitted complaints.
- Assign complaints to responsible departments.
- Update complaint statuses and resolution remarks.
- Manage users and departments.
- Monitor complaint statistics and reports.

## Project Structure

```text
CivicTrack/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── assets/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env
│
├── .gitignore
└── README.md
```

_Note: The folder structure may evolve during development._

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB
- Visual Studio Code
- Git

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the Project

```bash
cd CivicTrack
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 5. Start the Backend Server

```bash
npm run dev
```

### 6. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 7. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the application.

## Future Enhancements

- Interactive map integration to identify reported issues geographically.
- Email and real-time notifications for complaint updates.
- Department-wise performance analytics.
- Duplicate complaint detection.
- Citizen feedback and satisfaction ratings.
- Mobile-friendly and progressive web application support.

## Project Status

**Development in Progress**

CivicTrack is being developed as a full-stack web application using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

## Author

**Nivetha S.**

MCA Postgraduate

## License

This project is developed for academic and educational purposes.
