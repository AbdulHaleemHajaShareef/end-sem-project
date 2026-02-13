# Beginner Setup Guide for Smart Campus Identity System

Welcome to the **Smart Campus Identity System** project! This guide will provide you with comprehensive step-by-step instructions to set up and run the project on your local machine.

## Prerequisites
Before you begin, ensure you have the following tools installed:
- [Node.js](https://nodejs.org/) (version 14 or above)
- [Git](https://git-scm.com/)
- A code editor (e.g., [Visual Studio Code](https://code.visualstudio.com/))

## Step 1: Clone the Repository
Open your terminal (or Git Bash on Windows) and run the following command to clone the repository:
```bash
git clone https://github.com/AbdulHaleemHajaShareef/end-sem-project.git
```

## Step 2: Navigate to the Project Directory
Change into the project directory:
```bash
cd end-sem-project
```

## Step 3: Install Dependencies
Before you can run the project, you need to install the necessary dependencies. Run:
```bash
npm install
```

## Step 4: Set Up Environment Variables
Create a `.env` file in the root of the project directory and add the following variables:
```
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
```
Make sure to replace `your_database_url` and `your_jwt_secret` with your actual database link and JWT secret, respectively.

## Step 5: Running the Application
You can start the application by running the following command:
```bash
npm start
```

## Step 6: Access the Application
Open your web browser and go to `http://localhost:3000` to access the Smart Campus Identity System.

## Troubleshooting
If you encounter any issues, ensure that:
- All dependencies are correctly installed.
- Your environment variables are set properly.
- You have Node.js running and have opened the correct port.

## Conclusion
Congratulations! You've successfully set up the Smart Campus Identity System. If you have any questions or need further assistance, feel free to open an issue in the repository or contact the maintainer. 

Happy coding!