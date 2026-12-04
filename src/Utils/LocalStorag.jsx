
const Employees = [
  {
    id: 1,
    firstName: "Ramesh",
    email: "employee1@gmail.com",
    password: "123456",
    taskNumbers: { active: 1, newTask: 1, completed: 1, failed: 0 },
    tasks: [
      {
        taskTitle: "Create Login Page",
        taskDescription: "Create a responsive login page using React and CSS.",
        taskDate: "2026-11-12",
        taskCategory: "Frontend",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Build Navbar",
        taskDescription: "Create a responsive navigation bar with proper links.",
        taskDate: "2026-11-13",
        taskCategory: "Frontend",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Fix CSS Bugs",
        taskDescription: "Fix alignment and responsive design issues.",
        taskDate: "2026-11-10",
        taskCategory: "Design",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 2,
    firstName: "Kishan",
    email: "employee2@gmail.com",
    password: "123456",
    taskNumbers: { active: 1, newTask: 1, completed: 0, failed: 1 },
    tasks: [
      {
        taskTitle: "Create Dashboard",
        taskDescription: "Design and develop an employee dashboard.",
        taskDate: "2026-11-12",
        taskCategory: "Frontend",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "API Integration",
        taskDescription: "Connect the frontend application with REST API.",
        taskDate: "2026-11-14",
        taskCategory: "Backend",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Update Profile",
        taskDescription: "Add profile editing functionality.",
        taskDate: "2026-11-09",
        taskCategory: "Frontend",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 3,
    firstName: "Dilip",
    email: "employee3@gmail.com",
    password: "123456",
    taskNumbers: { active: 1, newTask: 1, completed: 1, failed: 0 },
    tasks: [
      {
        taskTitle: "Build React Components",
        taskDescription: "Create reusable components for the website.",
        taskDate: "2026-11-12",
        taskCategory: "React",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Create Footer",
        taskDescription: "Design a responsive footer section.",
        taskDate: "2026-11-13",
        taskCategory: "Frontend",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "GitHub Deployment",
        taskDescription: "Upload and deploy the project on GitHub Pages.",
        taskDate: "2026-11-08",
        taskCategory: "Deployment",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 4,
    firstName: "Mahesh",
    email: "employee4@gmail.com",
    password: "123456",
    taskNumbers: { active: 1, newTask: 1, completed: 0, failed: 1 },
    tasks: [
      {
        taskTitle: "Design Landing Page",
        taskDescription: "Create an attractive landing page for the project.",
        taskDate: "2026-11-12",
        taskCategory: "Design",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Form Validation",
        taskDescription: "Add validation to all input fields.",
        taskDate: "2026-11-14",
        taskCategory: "JavaScript",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Responsive Design",
        taskDescription: "Make the website responsive on mobile devices.",
        taskDate: "2026-11-10",
        taskCategory: "CSS",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 5,
    firstName: "Arjun",
    email: "employee5@gmail.com",
    password: "123456",
    taskNumbers: { active: 1, newTask: 1, completed: 1, failed: 0 },
    tasks: [
      {
        taskTitle: "Create Contact Page",
        taskDescription: "Build a contact page with a working contact form.",
        taskDate: "2026-11-12",
        taskCategory: "Frontend",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        taskTitle: "Test Login System",
        taskDescription: "Test the authentication system with different users.",
        taskDate: "2026-11-11",
        taskCategory: "Testing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        taskTitle: "Fix Dashboard Errors",
        taskDescription: "Find and fix dashboard functionality errors.",
        taskDate: "2026-11-12",
        taskCategory: "Debugging",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  }
];

const Admin = {
  id: 1,
  email: "admin@gmail.com",
  password: "123456"
};
export const setlocalStorage =  ()=>{
localStorage.setItem('Employee', JSON.stringify(Employees));  
localStorage.setItem('Admin' , JSON.stringify(Admin));

}

export const getlocalStorage = ()=>{
   const Employee =  JSON.parse(localStorage.getItem('Employee'));
   const Admin =  JSON.parse(localStorage.getItem('Admin'));
 
   
 return { Employee , Admin}
   
}