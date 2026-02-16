export const projects = [
  {
    id: "admin-panel",
    title: "Admin Panel Dashboard",
    type: "practice", // practice | client | concept

    shortDescription:
      "Административная панель для управления пользователями и заказами.",

    description: `
    Этот проект — полнофункциональная dashboard-панель.
    Я реализовал систему навигации, управление состоянием,
    динамические таблицы и фильтрацию данных.
    `,

    role: "Frontend Developer",

    stack: ["React", "MUI", "Redux Toolkit", "React Router"],

    github: "https://github.com/yourname/admin-panel",
    demo: "https://adminpanel-demo.vercel.app",

    cover: "/images/projects/admin/cover.png",

    images: [
      "/images/projects/admin/1.png",
      "/images/projects/admin/2.png",
      "/images/projects/admin/3.png",
    ],

    longImage: "/images/projects/admin/full.png", // длинный скролл
  },
];
