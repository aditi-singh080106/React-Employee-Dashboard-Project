localStorage.clear();

const employees=  [
{
      "id": 1,
      "firstName": "Rahul",
      "email": "e@e.com",
      "password": "123",
      "taskNumbers": {
        "new": 1,
        "active": 2,
        "completed": 1,
        "failed": 1
      },
      "tasks": [
        {
          "active": true,
          "completed": false,
          "failed": false,
          "new": false,
          "taskTitle": "Fix login bug",
          "taskDescription": "Resolve authentication issue in login module",
          "taskDate": "2026-03-24"
        },
        {
          "active": false,
          "completed": true,
          "failed": false,
          "new": false,
          "taskTitle": "Update README",
          "taskDescription": "Add setup instructions to project README",
          "taskDate": "2026-03-20"
        },
        {
          "active": false,
          "completed": false,
          "failed": true,
          "new": false,
          "taskTitle": "Deploy backend",
          "taskDescription": "Deploy backend API to staging server",
          "taskDate": "2026-03-21"
        },
        {
          "active": false,
          "completed": false,
          "failed": false,
          "new": true,
          "taskTitle": "Create API tests",
          "taskDescription": "Write Postman tests for login APIs",
          "taskDate": "2026-03-26"
        }
      ]
    },
    {
      "id": 2,
      "firstName": "Priya",
      "email": "employee2@company.com",
      "password": "123",
      "taskNumbers": {
        "new": 1,
        "active": 3,
        "completed": 2,
        "failed": 0
      },
      "tasks": [
        {
          "active": true,
          "completed": false,
          "failed": false,
          "new": false,
          "taskTitle": "Create dashboard UI",
          "taskDescription": "Design main dashboard layout in React",
          "taskDate": "2026-03-25"
        },
        {
          "active": false,
          "completed": true,
          "failed": false,
          "new": false,
          "taskTitle": "Fix navbar issue",
          "taskDescription": "Correct responsive navbar alignment",
          "taskDate": "2026-03-18"
        },
        {
          "active": false,
          "completed": false,
          "failed": true,
          "new": false,
          "taskTitle": "Optimize images",
          "taskDescription": "Reduce image size for faster load",
          "taskDate": "2026-03-22"
        },
        {
          "active": false,
          "completed": false,
          "failed": false,
          "new": true,
          "taskTitle": "Add dark mode",
          "taskDescription": "Implement dark mode toggle in UI",
          "taskDate": "2026-03-27"
        }
      ]
    },
    {
      "id": 3,
      "firstName": "Amit",
      "email": "employee3@company.com",
      "password": "123",
      "taskNumbers": {
        "new": 1,
        "active": 2,
        "completed": 0,
        "failed": 1
      },
      "tasks": [
        {
          "active": true,
          "completed": false,
          "failed": false,
          "new": false,
          "taskTitle": "Database schema",
          "taskDescription": "Design database schema for task manager",
          "taskDate": "2026-03-26"
        },
        {
          "active": false,
          "completed": true,
          "failed": false,
          "new": false,
          "taskTitle": "API documentation",
          "taskDescription": "Write API docs for authentication routes",
          "taskDate": "2026-03-19"
        },
        {
          "active": false,
          "completed": false,
          "failed": true,
          "new": false,
          "taskTitle": "Server optimization",
          "taskDescription": "Improve backend performance",
          "taskDate": "2026-03-20"
        },
        {
          "active": false,
          "completed": false,
          "failed": false,
          "new": true,
          "taskTitle": "Add logging",
          "taskDescription": "Integrate Winston logging",
          "taskDate": "2026-03-27"
        }
      ]
    },
    {
      "id": 4,
      "firstName": "Sneha",
      "email": "employee4@company.com",
      "password": "123",
      "taskNumbers": {
        "new": 1,
        "active": 3,
        "completed": 1,
        "failed": 2
      },
      "tasks": [
        {
          "active": true,
          "completed": false,
          "failed": false,
          "new": false,
          "taskTitle": "Write unit tests",
          "taskDescription": "Create Jest tests for APIs",
          "taskDate": "2026-03-27"
        },
        {
          "active": false,
          "completed": true,
          "failed": false,
          "new": false,
          "taskTitle": "Bug fixing",
          "taskDescription": "Fix reported UI bugs",
          "taskDate": "2026-03-21"
        },
        {
          "active": false,
          "completed": false,
          "failed": true,
          "new": false,
          "taskTitle": "Performance audit",
          "taskDescription": "Check React app performance",
          "taskDate": "2026-03-22"
        },
        {
          "active": false,
          "completed": false,
          "failed": false,
          "new": true,
          "taskTitle": "Setup CI/CD",
          "taskDescription": "Configure GitHub Actions",
          "taskDate": "2026-03-28"
        }
      ]
    },
    {
      "id": 5,
      "firstName": "Vikram",
      "email": "employee5@company.com",
      "password": "123",
      "taskNumbers": {
        "new": 2,
        "active": 3,
        "completed": 1,
        "failed": 0
      },
      "tasks": [
        {
          "active": true,
          "completed": false,
          "failed": false,
          "new": false,
          "taskTitle": "Design landing page",
          "taskDescription": "Create responsive landing page design",
          "taskDate": "2026-03-28"
        },
        {
          "active": false,
          "completed": true,
          "failed": false,
          "new": false,
          "taskTitle": "Setup project repo",
          "taskDescription": "Initialize GitHub repo and README",
          "taskDate": "2026-03-17"
        },
        {
          "active": false,
          "completed": false,
          "failed": true,
          "new": false,
          "taskTitle": "Client meeting prep",
          "taskDescription": "Prepare slides for client presentation",
          "taskDate": "2026-03-21"
        },
        {
          "active": false,
          "completed": false,
          "failed": false,
          "new": true,
          "taskTitle": "SEO optimization",
          "taskDescription": "Improve landing page SEO",
          "taskDate": "2026-03-29"
        }
      ]
    }

  ]

const admin = [
  {
    "id": 1,
    "firstName": "Admin",
    "email": "admin@company.com",
    "password": "123"
  }
]

export const setLocalStorage = () => {
    localStorage.setItem('employees',JSON.stringify(employees));
    localStorage.setItem('admins',JSON.stringify(admin));
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'));
    const admin = JSON.parse(localStorage.getItem('admins'));
    // console.log(employeesData);
    // console.log(adminData);

    return {employees,admin};
}