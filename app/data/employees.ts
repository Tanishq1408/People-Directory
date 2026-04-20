export interface Employee {
  id: string
  name: string
  role: string
  department: string
  manager: string
  startDate: string
  location: string
  email: string
  avatar?: string
}

export const employees: Employee[] = [
  {
    id: "1",
    name: "Felix Heck",
    role: "Head of People Tech & Analytics",
    department: "People Tech",
    manager: "Chief People Officer",
    startDate: "2021-03-15",
    location: "Berlin, Germany",
    email: "felix.heck@sumup.com",
  },
  {
    id: "2",
    name: "Tanishq Singh",
    role: "Working Student — Product Engineer",
    department: "People Tech",
    manager: "Felix Heck",
    startDate: "2025-04-01",
    location: "Berlin, Germany",
    email: "tanishq.singh@sumup.com",
  },
  {
    id: "3",
    name: "Maria Santos",
    role: "Senior Software Engineer",
    department: "Payments",
    manager: "Felix Heck",
    startDate: "2020-07-01",
    location: "Sofia, Bulgaria",
    email: "maria.santos@sumup.com",
  },
  {
    id: "4",
    name: "Liam O'Brien",
    role: "Product Manager",
    department: "Merchant",
    manager: "Felix Heck",
    startDate: "2019-11-12",
    location: "Dublin, Ireland",
    email: "liam.obrien@sumup.com",
  },
  {
    id: "5",
    name: "Priya Nair",
    role: "Data Analyst",
    department: "People Tech",
    manager: "Felix Heck",
    startDate: "2022-02-28",
    location: "Bengaluru, India",
    email: "priya.nair@sumup.com",
  },
  {
    id: "6",
    name: "Carlos Mendez",
    role: "Backend Engineer",
    department: "Platform",
    manager: "Felix Heck",
    startDate: "2021-09-01",
    location: "São Paulo, Brazil",
    email: "carlos.mendez@sumup.com",
  },
  {
    id: "7",
    name: "Sophie Wagner",
    role: "People Business Partner",
    department: "People",
    manager: "Felix Heck",
    startDate: "2020-05-14",
    location: "Berlin, Germany",
    email: "sophie.wagner@sumup.com",
  },
  {
    id: "8",
    name: "Ahmed Al-Rashid",
    role: "Security Engineer",
    department: "Platform",
    manager: "Felix Heck",
    startDate: "2022-08-22",
    location: "London, UK",
    email: "ahmed.alrashid@sumup.com",
  },
  {
    id: "9",
    name: "Yuki Tanaka",
    role: "Frontend Engineer",
    department: "Merchant",
    manager: "Felix Heck",
    startDate: "2023-01-09",
    location: "Tokyo, Japan",
    email: "yuki.tanaka@sumup.com",
  },
  {
    id: "10",
    name: "Elena Popescu",
    role: "Legal Counsel",
    department: "Legal",
    manager: "Felix Heck",
    startDate: "2019-06-03",
    location: "Bucharest, Romania",
    email: "elena.popescu@sumup.com",
  },
  {
    id: "11",
    name: "James Okafor",
    role: "DevOps Engineer",
    department: "Platform",
    manager: "Felix Heck",
    startDate: "2021-12-01",
    location: "Lagos, Nigeria",
    email: "james.okafor@sumup.com",
  },
  {
    id: "12",
    name: "Nina Kovač",
    role: "UX Designer",
    department: "Merchant",
    manager: "Felix Heck",
    startDate: "2022-04-18",
    location: "Ljubljana, Slovenia",
    email: "nina.kovac@sumup.com",
  },
]

export const departments = [...new Set(employees.map((e) => e.department))].sort()
