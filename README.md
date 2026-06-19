#Job Application Tracker – Overview
-The Job Application Tracker is a full-stack web application designed to help users organize and manage their job search in one place instead of using messy spreadsheets.
-It allows users to add, update, view, and delete job applications while tracking their progress through different stages like Applied, Interviewing, Offered, and Rejected.

#Tech Used This Project
1.Frontend
-React.js / Next.js
-React Router DOM
-Axios (API calls)
-Tailwind CSS / CSS (for UI styling)
- Icons (FaSearch, FaBriefcase, etc.)

2.Backend
-Node.js
-Express.js
-REST API (CRUD operations)
-JWT Authentication (if implemented)

3.Database
-PostgreSQL (preferred as per task)
-Prisma Client for database queris

4.Development Tools
-dotenv (environment variables)
-Nodemon (development server)
-it & GitHub (version control)


#installation Steps 
-Clone the repository
-Go to backend folder and run npm install
-Create .env file and add DATABASE_URL, PORT, JWT_SECRET
-Run Prisma setup: npx prisma migrate dev + npx prisma generate
-Start backend: npm run dev
-Go to frontend folder and run npm install
-Start frontend: npm run dev
-Open app in browser (localhost)


#How To Run Project
Backend:
-cd backend 
-node index.js

Frontend:
-cd frontend  
-npm run dev



Test the URL Link
Create Job
POST http://localhost:3000/api/applications
📄 Get All Jobs
GET http://localhost:3000/api/applications
🔍 Get Single Job
GET http://localhost:3000/api/applications/:id
✏️ Update Job
PUT http://localhost:3000/api/applications/:id
❌ Delete Job
DELETE http://localhost:3000/api/applications/:id



#Demo Link (Video)

https://drive.google.com/drive/folders/1ubyhGCHAEJrVsCyas6lp04m28vjmRQ3J?usp=drive_link

https://youtu.be/E3eKWSzDA00

https://youtu.be/jDywmPQ7Ero

https://youtu.be/c6Hzcv0V8ds

https://youtu.be/JUELu3kPfhU


