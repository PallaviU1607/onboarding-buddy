import { TaskTemplate, PersonalizedTask, TaskReview, TaskDependency } from '../types/tasks';

// ============================================================
// Mock Task Templates (Reusable Onboarding Blueprints)
// ============================================================
export const mockTaskTemplates: TaskTemplate[] = [
  {
    id: "template-1",
    name: "Company Policies & Compliance Acknowledgment",
    description: "Review and accept all mandatory company policies including IT security, data privacy, code of conduct, and workplace safety regulations",
    deliverables: ["Signed IT Security Policy acknowledgment", "Signed Data Privacy Policy acknowledgment", "Signed Code of Conduct acknowledgment"],
    estimatedEffort: 1,
    createdBy: "1", // Created by admin
    createdByRole: "admin",
    createdAt: new Date("2025-05-01"),
  },
  {
    id: "template-2",
    name: "IT Setup & System Access",
    description: "Set up workstation, request necessary software licenses, configure VPN, email, and get access to all required internal tools and systems",
    deliverables: ["Workstation setup confirmation", "VPN and remote access configured", "All required tool access verified"],
    estimatedEffort: 2,
    createdBy: "2", // Created by manager
    createdByRole: "manager",
    createdAt: new Date("2025-05-02"),
  },
  {
    id: "template-3",
    name: "Mandatory Compliance Training",
    description: "Complete all required compliance training courses including information security awareness, anti-harassment, workplace safety, and data handling procedures",
    deliverables: ["Training completion certificates", "Post-training assessment scores", "Signed training acknowledgment form"],
    estimatedEffort: 3,
    createdBy: "1", // Created by admin
    createdByRole: "admin",
    createdAt: new Date("2025-05-03"),
  },
  {
    id: "template-4",
    name: "Team Introduction & Orientation",
    description: "Meet key team members, understand the organizational structure, attend orientation sessions, and learn about team workflows and communication channels",
    deliverables: ["Completed intro meetings with team members", "Orientation session attendance record", "Team communication channels joined"],
    estimatedEffort: 3,
    createdBy: "2", // Created by manager
    createdByRole: "manager",
    createdAt: new Date("2025-05-04"),
  },
  {
    id: "template-5",
    name: "Benefits & HR Documentation",
    description: "Complete benefits enrollment, submit required HR documents, set up payroll information, and review employee handbook",
    deliverables: ["Benefits enrollment confirmation", "Tax and payroll forms submitted", "Emergency contact information submitted"],
    estimatedEffort: 2,
    createdBy: "1", // Created by admin
    createdByRole: "admin",
    createdAt: new Date("2025-05-05"),
  },
  {
    id: "template-6",
    name: "Role-Specific Onboarding",
    description: "Complete role-specific training, understand team projects and codebase (for engineers), learn department-specific tools, and shadow a senior team member",
    deliverables: ["Role-specific training completion", "Shadow session summary", "First contribution or deliverable in role"],
    estimatedEffort: 5,
    createdBy: "2", // Created by manager
    createdByRole: "manager",
    createdAt: new Date("2025-05-06"),
  },
];

// ============================================================
// Mock Personalized Tasks (Assigned to Specific New Hires)
// ============================================================
export const mockPersonalizedTasks: PersonalizedTask[] = [

  // -------------------------------------------------------
  // Tasks for New Hire User (user 4, reports to Manager User / user 2)
  // -------------------------------------------------------
  {
    id: "task-1",
    templateId: "template-1",
    name: "Review & Accept Company Policies",
    description: "Read and acknowledge all mandatory company policies",
    expandedDescription: `# Task: Review & Accept Company Policies

Welcome to the team! Before you begin your work, you need to review and formally acknowledge the company's core policies. This is a mandatory step for all new employees and is critical for legal compliance and workplace safety.

## Why This Matters
Understanding company policies protects both you and the organization. These policies outline expected behavior, data handling procedures, and your rights as an employee. Completing this promptly is a **high-priority** task.

## What You Need To Do

### 1. IT Security Policy (Estimated: 30 minutes)
- Read the IT Security Policy document available on the company intranet
- Understand the rules around password management, device security, and acceptable use of company systems
- Pay special attention to sections on phishing awareness and incident reporting
- Sign the digital acknowledgment form

### 2. Data Privacy Policy (Estimated: 30 minutes)
- Review the Data Privacy and Protection Policy
- Understand how the company collects, stores, and processes personal and customer data
- Learn about your responsibilities under GDPR/data protection regulations
- Sign the digital acknowledgment form

### 3. Code of Conduct (Estimated: 30 minutes)
- Read the Employee Code of Conduct
- Understand workplace behavior expectations, conflict of interest guidelines, and ethical standards
- Review the whistleblower and reporting procedures
- Sign the digital acknowledgment form

## Deliverables
1. **Signed IT Security Policy acknowledgment** — Digital signature confirming you've read and understood the policy
2. **Signed Data Privacy Policy acknowledgment** — Digital signature confirming compliance commitment
3. **Signed Code of Conduct acknowledgment** — Digital signature confirming you agree to abide by the code

## Tips
- Take your time reading each policy — don't just skim
- Note down any questions you have and discuss them with your manager or HR
- Keep copies of your signed acknowledgments for your records`,
    deliverables: ["Signed IT Security Policy acknowledgment", "Signed Data Privacy Policy acknowledgment", "Signed Code of Conduct acknowledgment"],
    assignedTo: "4",
    difficulty: 1,
    priority: 5,
    estimatedEffort: 1,
    status: "completed",
    dependencies: [],
    startDate: new Date("2025-05-15"),
    dueDate: new Date("2025-05-16"),
    completedDate: new Date("2025-05-15"),
    isOnTime: true,
    attachments: [],
    createdBy: "2",
    createdAt: new Date("2025-05-10"),
    completionNotes: "All three policies reviewed and digitally signed. No questions or concerns.",
    reviewId: "review-1",
  },
  {
    id: "task-2",
    templateId: "template-2",
    name: "Set Up Workstation & System Access",
    description: "Configure your laptop, set up VPN, email, and request access to all required tools",
    expandedDescription: `# Task: Set Up Workstation & System Access

Your workstation is the foundation of your daily work. This task ensures you have all the necessary tools, access, and configurations to be productive from day one.

## Why This Matters
Without proper system access, you won't be able to collaborate with your team, access code repositories, or use essential company tools. This is a **high-priority** setup task.

## What You Need To Do

### 1. Laptop & Hardware Setup (Day 1)
- Unbox and power on your company laptop
- Complete the initial OS setup using the credentials provided by IT
- Connect to the office Wi-Fi network (credentials in your welcome packet)
- Install required software from the company's approved software portal
- Verify your printer and display connections work

### 2. VPN & Remote Access Setup (Day 1)
- Download and install the company VPN client
- Configure VPN using the setup guide from IT
- Test VPN connectivity from outside the office network
- Set up multi-factor authentication (MFA) for VPN access

### 3. Email & Communication Tools (Day 1)
- Log into your company email account
- Set up your email signature using the company template
- Install and configure Microsoft Teams / Slack
- Join your team's communication channels
- Update your profile with a photo and contact information

### 4. Internal Tools & Platform Access (Day 2)
- Request access to the following systems through the IT portal:
  - HR Self-Service Portal
  - Time & Attendance System
  - Expense Management System
  - Company Intranet / Knowledge Base
  - Project Management Tool (Jira/Asana)
- Verify you can log into each system successfully

## Deliverables
1. **Workstation setup confirmation** — Screenshot showing all required software installed
2. **VPN and remote access configured** — Confirmation of successful VPN test
3. **All required tool access verified** — Checklist of all tools with access status

## Need Help?
If you encounter any issues, contact the IT Help Desk at helpdesk@company.com or use the support chat on the intranet.`,
    deliverables: ["Workstation setup confirmation", "VPN and remote access configured", "All required tool access verified"],
    assignedTo: "4",
    difficulty: 2,
    priority: 5,
    estimatedEffort: 2,
    status: "completed",
    dependencies: ["task-1"],
    startDate: new Date("2025-05-16"),
    dueDate: new Date("2025-05-18"),
    completedDate: new Date("2025-05-17"),
    isOnTime: true,
    attachments: [],
    createdBy: "2",
    createdAt: new Date("2025-05-10"),
    completionNotes: "Laptop configured, VPN tested successfully, all tool access verified. Had to contact IT for Jira access which was resolved within 2 hours.",
    reviewId: "review-4",
  },
  {
    id: "task-3",
    templateId: "template-3",
    name: "Complete Mandatory Compliance Training",
    description: "Finish all required compliance training courses and assessments",
    expandedDescription: `# Task: Complete Mandatory Compliance Training

All employees are required to complete a set of mandatory training courses within their first two weeks. These courses cover essential topics related to workplace safety, data protection, and professional conduct.

## Why This Matters
Compliance training is not optional — it's a legal and regulatory requirement. Completing these courses protects you, your colleagues, and the company. This task has **medium priority** but must be completed within the deadline.

## Training Courses to Complete

### 1. Information Security Awareness (Estimated: 90 minutes)
- **Platform:** Company Learning Management System (LMS)
- **Content:** Phishing identification, password best practices, secure file sharing, incident reporting
- **Assessment:** 20-question quiz — minimum score of 80% required to pass
- **Certificate:** Download and save your completion certificate

### 2. Anti-Harassment & Workplace Respect (Estimated: 60 minutes)
- **Platform:** Company LMS
- **Content:** Recognizing harassment, reporting procedures, bystander intervention, creating an inclusive workplace
- **Assessment:** Scenario-based quiz — must achieve 100% to pass
- **Certificate:** Download and save your completion certificate

### 3. Workplace Health & Safety (Estimated: 45 minutes)
- **Platform:** Company LMS
- **Content:** Emergency evacuation procedures, fire safety, ergonomic workstation setup, first aid basics
- **Assessment:** 15-question quiz — minimum score of 85% required
- **Certificate:** Download and save your completion certificate

### 4. Data Handling & GDPR Fundamentals (Estimated: 60 minutes)
- **Platform:** Company LMS
- **Content:** Data classification, handling sensitive information, GDPR rights, data breach procedures
- **Assessment:** 25-question quiz — minimum score of 80% required
- **Certificate:** Download and save your completion certificate

## Deliverables
1. **Training completion certificates** — Download certificates from each course and keep them for your records
2. **Post-training assessment scores** — Ensure you meet the minimum passing score for each course
3. **Signed training acknowledgment form** — Sign the form confirming you've completed all mandatory training

## Tips
- Block out focused time on your calendar for each course
- Take notes — the content will be useful in your day-to-day work
- If you fail an assessment, you can retake it after a 24-hour waiting period`,
    deliverables: ["Training completion certificates", "Post-training assessment scores", "Signed training acknowledgment form"],
    assignedTo: "4",
    difficulty: 2,
    priority: 4,
    estimatedEffort: 3,
    status: "in-progress",
    dependencies: ["task-1"],
    startDate: new Date("2025-05-17"),
    dueDate: new Date("2025-05-22"),
    attachments: [],
    createdBy: "2",
    createdAt: new Date("2025-05-10"),
  },
  {
    id: "task-4",
    templateId: "template-4",
    name: "Team Introduction & Orientation Meetings",
    description: "Schedule and attend introduction meetings with your team and key stakeholders",
    expandedDescription: `# Task: Team Introduction & Orientation Meetings

Building relationships with your team is one of the most important parts of your onboarding. This task helps you understand who does what, how the team collaborates, and where you fit in.

## Why This Matters
Knowing your teammates and stakeholders accelerates your ability to contribute. Strong relationships from day one lead to better collaboration and faster problem-solving.

## What You Need To Do

### 1. Attend Company Orientation Session (Day 2-3)
- Attend the scheduled company-wide orientation session
- Learn about company history, mission, values, and organizational structure
- Meet other new hires joining around the same time
- Note: This session is pre-scheduled — check your calendar invite

### 2. Schedule 1:1 Meetings with Team Members (Week 1)
- Schedule 30-minute intro meetings with at least 5 team members
- Include your direct teammates, your mentor, and at least one person from a cross-functional team
- Prepare a brief self-introduction (your background, role, interests)
- Ask each person: What do they do? How does your role interact with theirs? Any tips for a new hire?

### 3. Join Team Communication Channels (Day 1-2)
- Join all relevant Slack/Teams channels for your team
- Introduce yourself in the team's general channel
- Subscribe to relevant email distribution lists

### 4. Review Organizational Chart (Day 2)
- Review the company org chart on the intranet
- Identify your reporting line: who you report to, who reports to your manager
- Understand the structure of your department and adjacent teams

## Deliverables
1. **Completed intro meetings with team members** — Brief summary of each meeting (2-3 bullet points per person)
2. **Orientation session attendance record** — Confirmation that you attended the orientation
3. **Team communication channels joined** — List of channels you've joined with confirmation`,
    deliverables: ["Completed intro meetings with team members", "Orientation session attendance record", "Team communication channels joined"],
    assignedTo: "4",
    difficulty: 2,
    priority: 3,
    estimatedEffort: 3,
    status: "assigned",
    dependencies: ["task-2"],
    startDate: new Date("2025-05-19"),
    dueDate: new Date("2025-05-23"),
    attachments: [],
    createdBy: "2",
    createdAt: new Date("2025-05-10"),
  },
  {
    id: "task-5",
    templateId: "template-5",
    name: "Complete Benefits Enrollment & HR Paperwork",
    description: "Enroll in benefits, submit tax forms, and complete all required HR documentation",
    expandedDescription: `# Task: Complete Benefits Enrollment & HR Paperwork

This task covers all the essential HR documentation and benefits enrollment that must be completed within your first 30 days of employment.

## Why This Matters
Missing the benefits enrollment window means you'll have to wait until the next open enrollment period. Completing tax and payroll forms promptly ensures you get paid correctly and on time.

## What You Need To Do

### 1. Benefits Enrollment (Complete within 30 days)
- Log into the HR Self-Service Portal
- Review available benefits packages:
  - Health insurance (medical, dental, vision)
  - Life insurance and disability coverage
  - Retirement/401(k) plan — note the company match percentage
  - Employee Stock Purchase Plan (if applicable)
  - Wellness programs and gym membership subsidies
- Select your benefits and add any dependents
- Confirm and submit your enrollment

### 2. Tax & Payroll Forms (Week 1)
- Complete your W-4 form (federal tax withholding)
- Complete state tax withholding form (if applicable)
- Set up direct deposit — provide bank account information
- Verify your first pay date on the payroll calendar

### 3. Emergency Contact & Personal Information (Week 1)
- Update your emergency contact information in the HR portal
- Verify your personal details (address, phone, email) are correct
- Upload a photo for your employee badge/profile
- Review and sign the employee handbook acknowledgment

## Deliverables
1. **Benefits enrollment confirmation** — Screenshot or confirmation email showing your enrollment selections
2. **Tax and payroll forms submitted** — Confirmation that W-4 and direct deposit are set up
3. **Emergency contact information submitted** — Confirmation from the HR portal

## Important Deadlines
- Benefits enrollment: Must be completed within **30 days** of your start date
- Tax forms: Should be completed within **Week 1** to avoid payroll delays
- Emergency contacts: Must be submitted within **Week 1**`,
    deliverables: ["Benefits enrollment confirmation", "Tax and payroll forms submitted", "Emergency contact information submitted"],
    assignedTo: "4",
    difficulty: 1,
    priority: 4,
    estimatedEffort: 2,
    status: "assigned",
    dependencies: [],
    startDate: new Date("2025-05-15"),
    dueDate: new Date("2025-06-14"),
    attachments: [],
    createdBy: "2",
    createdAt: new Date("2025-05-10"),
  },

  // -------------------------------------------------------
  // Tasks for Janna (user 7, reports to Jan / user 5)
  // -------------------------------------------------------
  {
    id: "task-6",
    templateId: "template-1",
    name: "Review & Accept Company Policies",
    description: "Read and acknowledge all mandatory company policies",
    expandedDescription: `# Task: Review & Accept Company Policies

Welcome aboard! As part of your onboarding, you must review and formally acknowledge the company's core policies. This is a mandatory, high-priority compliance requirement for all new employees.

## Policies to Review

### 1. IT Security Policy
- Covers acceptable use of company devices and networks
- Password management and multi-factor authentication requirements
- Reporting security incidents and phishing attempts

### 2. Data Privacy Policy
- How the company handles personal and customer data
- Your responsibilities under data protection regulations
- Procedures for handling confidential information

### 3. Code of Conduct
- Workplace behavior expectations and professional standards
- Conflict of interest guidelines
- Reporting concerns and whistleblower protections

## Deliverables
1. **Signed IT Security Policy acknowledgment**
2. **Signed Data Privacy Policy acknowledgment**
3. **Signed Code of Conduct acknowledgment**

Review each policy carefully, then sign the digital acknowledgment forms on the HR portal.`,
    deliverables: ["Signed IT Security Policy acknowledgment", "Signed Data Privacy Policy acknowledgment", "Signed Code of Conduct acknowledgment"],
    assignedTo: "7",
    difficulty: 1,
    priority: 5,
    estimatedEffort: 1,
    status: "completed",
    dependencies: [],
    startDate: new Date("2025-05-15"),
    dueDate: new Date("2025-05-16"),
    completedDate: new Date("2025-05-15"),
    isOnTime: true,
    attachments: [],
    createdBy: "5",
    createdAt: new Date("2025-05-10"),
    completionNotes: "All policies reviewed and acknowledged. Raised a question about remote work security guidelines which was clarified by the manager.",
    reviewId: "review-2",
  },
  {
    id: "task-7",
    templateId: "template-3",
    name: "Complete Mandatory Compliance Training",
    description: "Finish all required compliance training courses and pass assessments",
    expandedDescription: `# Task: Complete Mandatory Compliance Training

Complete the required set of compliance training courses on the company Learning Management System (LMS). Each course includes an assessment that you must pass.

## Courses to Complete

### 1. Information Security Awareness (90 min)
- Topics: Phishing, password security, secure file sharing
- Assessment: 20 questions, 80% minimum to pass

### 2. Anti-Harassment & Workplace Respect (60 min)
- Topics: Recognizing harassment, reporting, inclusive workplace
- Assessment: Scenario-based, 100% required to pass

### 3. Workplace Health & Safety (45 min)
- Topics: Emergency procedures, fire safety, ergonomics
- Assessment: 15 questions, 85% minimum to pass

### 4. Data Handling & GDPR Fundamentals (60 min)
- Topics: Data classification, GDPR rights, breach procedures
- Assessment: 25 questions, 80% minimum to pass

## Deliverables
1. **Training completion certificates** from each course
2. **Post-training assessment scores** meeting minimum requirements
3. **Signed training acknowledgment form**`,
    deliverables: ["Training completion certificates", "Post-training assessment scores", "Signed training acknowledgment form"],
    assignedTo: "7",
    difficulty: 2,
    priority: 4,
    estimatedEffort: 3,
    status: "completed",
    dependencies: ["task-6"],
    startDate: new Date("2025-05-16"),
    dueDate: new Date("2025-05-21"),
    completedDate: new Date("2025-05-20"),
    isOnTime: true,
    attachments: [],
    createdBy: "5",
    createdAt: new Date("2025-05-10"),
    completionNotes: "All four courses completed. Scores: Security 95%, Anti-Harassment 100%, Safety 90%, GDPR 88%. Certificates downloaded.",
    reviewId: "review-3",
  },
  {
    id: "task-8",
    templateId: "template-2",
    name: "Set Up Workstation & System Access",
    description: "Configure laptop, VPN, email, and get access to all required internal tools",
    expandedDescription: `# Task: Set Up Workstation & System Access

Get your workstation fully configured and request access to all internal systems you'll need for your role.

## Steps

### 1. Laptop Setup
- Complete initial OS setup with provided credentials
- Install required software from the approved software portal
- Configure display settings and peripherals

### 2. VPN & Remote Access
- Install and configure VPN client
- Set up multi-factor authentication
- Test remote connectivity

### 3. Email & Communication
- Set up email with company signature template
- Configure Teams/Slack and join team channels
- Update your profile information

### 4. Tool Access Requests
- Submit access requests via IT portal for: HR Portal, Time & Attendance, Expense System, Knowledge Base

## Deliverables
1. **Workstation setup confirmation**
2. **VPN and remote access configured**
3. **All required tool access verified**`,
    deliverables: ["Workstation setup confirmation", "VPN and remote access configured", "All required tool access verified"],
    assignedTo: "7",
    difficulty: 2,
    priority: 5,
    estimatedEffort: 2,
    status: "in-progress",
    dependencies: ["task-6"],
    startDate: new Date("2025-05-16"),
    dueDate: new Date("2025-05-19"),
    attachments: [],
    createdBy: "5",
    createdAt: new Date("2025-05-10"),
  },
  {
    id: "task-9",
    templateId: "template-4",
    name: "Team Introduction & Orientation Meetings",
    description: "Attend orientation and schedule intro meetings with key team members",
    expandedDescription: `# Task: Team Introduction & Orientation Meetings

Get to know your team, understand the organizational structure, and build relationships that will support your success.

## What You Need To Do

### 1. Company Orientation Session
- Attend the scheduled company orientation (check your calendar)
- Learn about company history, values, and culture
- Meet other new hires

### 2. 1:1 Meetings with Team Members
- Schedule 30-minute intro meetings with at least 5 team members
- Prepare a brief self-introduction
- Ask about their role, how you'll work together, and tips for new hires

### 3. Communication Channels
- Join all relevant team channels on Slack/Teams
- Introduce yourself in the team general channel
- Subscribe to relevant mailing lists

## Deliverables
1. **Completed intro meetings with team members**
2. **Orientation session attendance record**
3. **Team communication channels joined**`,
    deliverables: ["Completed intro meetings with team members", "Orientation session attendance record", "Team communication channels joined"],
    assignedTo: "7",
    difficulty: 2,
    priority: 3,
    estimatedEffort: 3,
    status: "assigned",
    dependencies: ["task-8"],
    startDate: new Date("2025-05-20"),
    dueDate: new Date("2025-05-25"),
    attachments: [],
    createdBy: "5",
    createdAt: new Date("2025-05-14"),
  },
  {
    id: "task-10",
    templateId: "template-6",
    name: "Role-Specific Onboarding: Engineering",
    description: "Complete engineering-specific onboarding including codebase walkthrough, dev environment setup, and first code contribution",
    expandedDescription: `# Task: Role-Specific Onboarding — Engineering

Now that you've completed the general onboarding tasks, it's time to dive into your role-specific onboarding. This task focuses on getting you productive as an engineer within the team.

## What You Need To Do

### 1. Development Environment Deep Dive (Day 1-2)
- Clone the team's main repositories
- Follow the setup guide in each repo's README
- Build and run the application locally
- Verify all tests pass in your local environment

### 2. Codebase Walkthrough with Mentor (Day 2-3)
- Schedule a 1-hour codebase walkthrough with your assigned mentor
- Understand the architecture, key modules, and coding conventions
- Review the team's branching strategy and PR guidelines
- Document any questions for follow-up

### 3. Shadow Session (Day 3-4)
- Shadow a senior engineer for half a day
- Observe their workflow, tools usage, and communication patterns
- Attend a code review or sprint planning session together
- Write a brief summary of what you learned

### 4. First Contribution (Day 4-5)
- Pick a "good first issue" from the team's backlog
- Create a branch, implement the fix/feature
- Submit a pull request following team guidelines
- Address code review feedback

## Deliverables
1. **Role-specific training completion** — Confirmation of dev environment setup and codebase walkthrough
2. **Shadow session summary** — Brief notes on what you observed and learned
3. **First contribution or deliverable in role** — Link to your first merged pull request`,
    deliverables: ["Role-specific training completion", "Shadow session summary", "First contribution or deliverable in role"],
    assignedTo: "7",
    difficulty: 3,
    priority: 3,
    estimatedEffort: 5,
    status: "assigned",
    dependencies: ["task-8", "task-9"],
    startDate: new Date("2025-05-26"),
    dueDate: new Date("2025-06-02"),
    attachments: [],
    createdBy: "5",
    createdAt: new Date("2025-05-14"),
  },
];

// ============================================================
// Mock Task Reviews
// ============================================================
export const mockTaskReviews: TaskReview[] = [
  {
    id: "review-1",
    taskId: "task-1",
    assignedTo: "3", // Assigned to Mentor User
    status: "completed",
    score: 9,
    notes: "All three policies reviewed and acknowledged on time. The new hire demonstrated good attention to detail by asking a clarifying question about the remote access section of the IT Security Policy. Well done!",
    createdBy: "2", // Created by Manager User
    createdAt: new Date("2025-05-15"),
    completedDate: new Date("2025-05-16"),
  },
  {
    id: "review-2",
    taskId: "task-6",
    assignedTo: "6", // Assigned to Claudio (mentor)
    status: "completed",
    score: 10,
    notes: "Excellent work! All policies reviewed thoroughly. The new hire raised a thoughtful question about remote work security guidelines which shows engagement with the material. Completed ahead of schedule.",
    createdBy: "5", // Created by Jan (manager)
    createdAt: new Date("2025-05-15"),
    completedDate: new Date("2025-05-16"),
  },
  {
    id: "review-3",
    taskId: "task-7",
    assignedTo: "6", // Assigned to Claudio (mentor)
    status: "in-progress",
    notes: "Reviewing training certificates and assessment scores. Initial check shows all courses completed with scores above minimum thresholds. Need to verify the GDPR fundamentals certificate.",
    createdBy: "6",
    createdAt: new Date("2025-05-20"),
  },
  {
    id: "review-4",
    taskId: "task-2",
    assignedTo: "3", // Assigned to Mentor User
    status: "assigned",
    notes: "",
    createdBy: "3",
    createdAt: new Date("2025-05-18"),
  },
];

// ============================================================
// Mock Task Dependencies
// ============================================================
export const mockTaskDependencies: TaskDependency[] = [
  {
    taskId: "task-2",
    dependsOnTaskId: "task-1", // IT Setup depends on Policy acceptance
  },
  {
    taskId: "task-3",
    dependsOnTaskId: "task-1", // Training depends on Policy acceptance
  },
  {
    taskId: "task-4",
    dependsOnTaskId: "task-2", // Team intros depend on IT Setup (need email/tools first)
  },
  {
    taskId: "task-7",
    dependsOnTaskId: "task-6", // Janna's training depends on policy acceptance
  },
  {
    taskId: "task-8",
    dependsOnTaskId: "task-6", // Janna's IT setup depends on policy acceptance
  },
  {
    taskId: "task-9",
    dependsOnTaskId: "task-8", // Janna's team intros depend on IT setup
  },
  {
    taskId: "task-10",
    dependsOnTaskId: "task-8", // Janna's role-specific depends on IT setup
  },
  {
    taskId: "task-10",
    dependsOnTaskId: "task-9", // Janna's role-specific depends on team intros
  },
];
