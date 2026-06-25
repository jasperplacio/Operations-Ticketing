export type Priority = 'Urgent' | 'High' | 'Medium' | 'Low';
export type Status = 'Open' | 'In Progress' | 'Resolved' | 'Closed';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  avatar: string;
  status: 'online' | 'offline';
  openTickets: number;
  resolvedTickets: number;
}

export interface Comment {
  id: string;
  author: string;
  authorAvatar: string;
  authorRole: string;
  message: string;
  timestamp: string;
  isAgent: boolean;
}

export interface Ticket {
  id: string;
  subject: string;
  description: string;
  requesterName: string;
  requesterEmail: string;
  priority: Priority;
  status: Status;
  assignee: string;
  assigneeAvatar: string;
  category: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  comments: Comment[];
}

export const teamMembers: TeamMember[] = [
  { id: 't1', name: 'Alex Rivera', role: 'Support Lead', email: 'alex@ticketflow.io', avatar: 'https://i.pravatar.cc/40?u=alexrivera', status: 'online', openTickets: 8, resolvedTickets: 142 },
  { id: 't2', name: 'Jordan Lee', role: 'Support Agent', email: 'jordan@ticketflow.io', avatar: 'https://i.pravatar.cc/40?u=jordanlee', status: 'online', openTickets: 5, resolvedTickets: 98 },
  { id: 't3', name: 'Sam Chen', role: 'Support Agent', email: 'sam@ticketflow.io', avatar: 'https://i.pravatar.cc/40?u=samchen', status: 'offline', openTickets: 3, resolvedTickets: 76 },
  { id: 't4', name: 'Morgan Kim', role: 'Senior Agent', email: 'morgan@ticketflow.io', avatar: 'https://i.pravatar.cc/40?u=morgankim', status: 'online', openTickets: 11, resolvedTickets: 203 },
  { id: 't5', name: 'Taylor Pham', role: 'Support Agent', email: 'taylor@ticketflow.io', avatar: 'https://i.pravatar.cc/40?u=taylorpham', status: 'online', openTickets: 6, resolvedTickets: 115 },
  { id: 't6', name: 'Casey Nguyen', role: 'Support Agent', email: 'casey@ticketflow.io', avatar: 'https://i.pravatar.cc/40?u=caseynguyen', status: 'offline', openTickets: 2, resolvedTickets: 54 },
  { id: 't7', name: 'Riley Okafor', role: 'Junior Agent', email: 'riley@ticketflow.io', avatar: 'https://i.pravatar.cc/40?u=rileyokafor', status: 'online', openTickets: 4, resolvedTickets: 31 },
  { id: 't8', name: 'Drew Santos', role: 'QA Specialist', email: 'drew@ticketflow.io', avatar: 'https://i.pravatar.cc/40?u=drewsantos', status: 'offline', openTickets: 1, resolvedTickets: 67 },
];

const sampleComments = (ticketId: string): Comment[] => [
  {
    id: `c1-${ticketId}`,
    author: 'System',
    authorAvatar: 'https://i.pravatar.cc/40?u=system',
    authorRole: 'Automation',
    message: 'Ticket created and assigned to support queue.',
    timestamp: '2024-06-10T09:00:00Z',
    isAgent: true,
  },
  {
    id: `c2-${ticketId}`,
    author: 'Alex Rivera',
    authorAvatar: 'https://i.pravatar.cc/40?u=alexrivera',
    authorRole: 'Support Lead',
    message: "Hi there! I've picked up your ticket and I'm looking into the issue right now. I'll have an update for you shortly.",
    timestamp: '2024-06-10T10:15:00Z',
    isAgent: true,
  },
  {
    id: `c3-${ticketId}`,
    author: 'Customer',
    authorAvatar: 'https://i.pravatar.cc/40?u=customer123',
    authorRole: 'User',
    message: 'Thank you! Looking forward to hearing back from you.',
    timestamp: '2024-06-10T10:30:00Z',
    isAgent: false,
  },
];

export const tickets: Ticket[] = [
  { id: 'TF-001', subject: 'Cannot log into my account after password reset', description: 'I reset my password using the forgot password flow but now I cannot log in. The system keeps saying my credentials are invalid even though I just set a new password.', requesterName: 'Emma Johnson', requesterEmail: 'emma.j@example.com', priority: 'Urgent', status: 'Open', assignee: 'Alex Rivera', assigneeAvatar: 'https://i.pravatar.cc/40?u=alexrivera', category: 'Authentication', tags: ['login', 'password'], createdAt: '2024-06-10T08:30:00Z', updatedAt: '2024-06-10T10:15:00Z', comments: sampleComments('TF-001') },
  { id: 'TF-002', subject: 'Billing charge appears twice this month', description: 'My credit card was charged twice for the same subscription period. Please refund the duplicate charge as soon as possible.', requesterName: 'Michael Torres', requesterEmail: 'm.torres@example.com', priority: 'High', status: 'In Progress', assignee: 'Morgan Kim', assigneeAvatar: 'https://i.pravatar.cc/40?u=morgankim', category: 'Billing', tags: ['billing', 'refund'], createdAt: '2024-06-10T09:00:00Z', updatedAt: '2024-06-11T14:00:00Z', comments: sampleComments('TF-002') },
  { id: 'TF-003', subject: 'Export to CSV not working', description: 'When I click the Export button on the Reports page, nothing happens. I need to export my data urgently for a board meeting.', requesterName: 'Sarah Mitchell', requesterEmail: 'sarah.m@example.com', priority: 'Medium', status: 'Open', assignee: 'Jordan Lee', assigneeAvatar: 'https://i.pravatar.cc/40?u=jordanlee', category: 'Feature', tags: ['export', 'reports'], createdAt: '2024-06-10T11:00:00Z', updatedAt: '2024-06-10T11:00:00Z', comments: sampleComments('TF-003') },
  { id: 'TF-004', subject: 'API rate limit exceeded unexpectedly', description: 'Our integration is hitting rate limits far below what our plan allows. We are on the Enterprise plan which should have 10,000 requests/hour.', requesterName: 'David Park', requesterEmail: 'd.park@enterprise.com', priority: 'Urgent', status: 'In Progress', assignee: 'Alex Rivera', assigneeAvatar: 'https://i.pravatar.cc/40?u=alexrivera', category: 'API', tags: ['api', 'rate-limit'], createdAt: '2024-06-11T07:30:00Z', updatedAt: '2024-06-11T09:00:00Z', comments: sampleComments('TF-004') },
  { id: 'TF-005', subject: 'How do I add team members to my workspace?', description: 'I cannot find the option to invite new team members. I see Settings but there is no Team section under it.', requesterName: 'Lisa Wang', requesterEmail: 'lisa.w@startup.io', priority: 'Low', status: 'Resolved', assignee: 'Taylor Pham', assigneeAvatar: 'https://i.pravatar.cc/40?u=taylorpham', category: 'General', tags: ['team', 'onboarding'], createdAt: '2024-06-09T14:00:00Z', updatedAt: '2024-06-09T15:30:00Z', comments: sampleComments('TF-005') },
  { id: 'TF-006', subject: 'Dark mode is not saving preference', description: 'Every time I log out and back in, the dark mode setting resets to light mode. Very annoying as I prefer dark mode for accessibility reasons.', requesterName: 'James O\'Brien', requesterEmail: 'james.ob@example.com', priority: 'Low', status: 'Open', assignee: 'Sam Chen', assigneeAvatar: 'https://i.pravatar.cc/40?u=samchen', category: 'UI/UX', tags: ['dark-mode', 'preferences'], createdAt: '2024-06-11T10:00:00Z', updatedAt: '2024-06-11T10:00:00Z', comments: sampleComments('TF-006') },
  { id: 'TF-007', subject: 'Mobile app crashes on iOS 17', description: 'The app crashes immediately after opening on my iPhone 15 Pro running iOS 17.4. I have tried reinstalling but the issue persists.', requesterName: 'Priya Sharma', requesterEmail: 'priya.s@example.com', priority: 'High', status: 'In Progress', assignee: 'Casey Nguyen', assigneeAvatar: 'https://i.pravatar.cc/40?u=caseynguyen', category: 'Mobile', tags: ['ios', 'crash'], createdAt: '2024-06-11T08:00:00Z', updatedAt: '2024-06-11T12:00:00Z', comments: sampleComments('TF-007') },
  { id: 'TF-008', subject: 'Request for SAML SSO setup documentation', description: 'We are implementing SSO for our organization and need detailed documentation on the SAML configuration process.', requesterName: 'Robert Chen', requesterEmail: 'r.chen@bigcorp.com', priority: 'Medium', status: 'Resolved', assignee: 'Riley Okafor', assigneeAvatar: 'https://i.pravatar.cc/40?u=rileyokafor', category: 'Security', tags: ['sso', 'saml', 'enterprise'], createdAt: '2024-06-08T13:00:00Z', updatedAt: '2024-06-09T11:00:00Z', comments: sampleComments('TF-008') },
  { id: 'TF-009', subject: 'Data not syncing between web and mobile', description: 'Changes I make on the web app do not appear in the mobile app for several hours. Real-time sync seems to be broken.', requesterName: 'Ana Lopez', requesterEmail: 'ana.l@example.com', priority: 'High', status: 'Open', assignee: 'Jordan Lee', assigneeAvatar: 'https://i.pravatar.cc/40?u=jordanlee', category: 'Sync', tags: ['sync', 'mobile', 'web'], createdAt: '2024-06-11T11:30:00Z', updatedAt: '2024-06-11T11:30:00Z', comments: sampleComments('TF-009') },
  { id: 'TF-010', subject: 'Invoice not received for last 3 months', description: 'I have not received any invoice emails for March, April, or May. My billing email address is correct in settings.', requesterName: 'Thomas Hughes', requesterEmail: 't.hughes@business.net', priority: 'Medium', status: 'Closed', assignee: 'Drew Santos', assigneeAvatar: 'https://i.pravatar.cc/40?u=drewsantos', category: 'Billing', tags: ['invoice', 'billing', 'email'], createdAt: '2024-06-07T16:00:00Z', updatedAt: '2024-06-08T10:00:00Z', comments: sampleComments('TF-010') },
  { id: 'TF-011', subject: 'Custom domain setup failing', description: 'Following the documentation for custom domain setup but keeps showing DNS verification failed.', requesterName: 'Kevin Park', requesterEmail: 'kevin.p@agency.com', priority: 'High', status: 'Open', assignee: 'Morgan Kim', assigneeAvatar: 'https://i.pravatar.cc/40?u=morgankim', category: 'Configuration', tags: ['domain', 'dns'], createdAt: '2024-06-11T09:00:00Z', updatedAt: '2024-06-11T09:00:00Z', comments: sampleComments('TF-011') },
  { id: 'TF-012', subject: 'Webhook events not firing on object update', description: 'Our webhook endpoint receives creation events but never receives update events. Verified endpoint is working correctly.', requesterName: 'Jennifer Walsh', requesterEmail: 'jen.w@techstartup.io', priority: 'High', status: 'In Progress', assignee: 'Alex Rivera', assigneeAvatar: 'https://i.pravatar.cc/40?u=alexrivera', category: 'API', tags: ['webhook', 'api', 'integration'], createdAt: '2024-06-10T15:00:00Z', updatedAt: '2024-06-11T08:30:00Z', comments: sampleComments('TF-012') },
  { id: 'TF-013', subject: 'Search results inaccurate after recent update', description: 'Since last Tuesday\'s update, the search feature returns completely unrelated results for queries that previously worked fine.', requesterName: 'Marco Rossi', requesterEmail: 'm.rossi@example.com', priority: 'Medium', status: 'Open', assignee: 'Sam Chen', assigneeAvatar: 'https://i.pravatar.cc/40?u=samchen', category: 'Feature', tags: ['search', 'bug'], createdAt: '2024-06-11T13:00:00Z', updatedAt: '2024-06-11T13:00:00Z', comments: sampleComments('TF-013') },
  { id: 'TF-014', subject: 'Need to transfer account ownership', description: 'I am leaving the company and need to transfer ownership to my colleague. How do I do this without losing any data?', requesterName: 'Sophie Turner', requesterEmail: 's.turner@company.com', priority: 'Low', status: 'In Progress', assignee: 'Taylor Pham', assigneeAvatar: 'https://i.pravatar.cc/40?u=taylorpham', category: 'Account', tags: ['account', 'ownership'], createdAt: '2024-06-11T14:30:00Z', updatedAt: '2024-06-11T15:00:00Z', comments: sampleComments('TF-014') },
  { id: 'TF-015', subject: 'Unable to delete archived projects', description: 'Archived projects do not have a delete option. I have over 50 old projects cluttering my workspace.', requesterName: 'Nathan Brooks', requesterEmail: 'n.brooks@example.com', priority: 'Low', status: 'Closed', assignee: 'Riley Okafor', assigneeAvatar: 'https://i.pravatar.cc/40?u=rileyokafor', category: 'Feature', tags: ['projects', 'delete'], createdAt: '2024-06-06T12:00:00Z', updatedAt: '2024-06-07T14:00:00Z', comments: sampleComments('TF-015') },
  { id: 'TF-016', subject: 'Two-factor authentication not sending SMS', description: '2FA SMS codes are not being received. Email codes work fine. Phone number is verified in my profile.', requesterName: 'Olivia Chen', requesterEmail: 'o.chen@example.com', priority: 'Urgent', status: 'Open', assignee: 'Morgan Kim', assigneeAvatar: 'https://i.pravatar.cc/40?u=morgankim', category: 'Security', tags: ['2fa', 'sms', 'security'], createdAt: '2024-06-11T16:00:00Z', updatedAt: '2024-06-11T16:00:00Z', comments: sampleComments('TF-016') },
  { id: 'TF-017', subject: 'Bulk import CSV failing at row 342', description: 'CSV import fails with "Invalid format" error at row 342. I have checked that row and it looks correct to me.', requesterName: 'Daniel Martinez', requesterEmail: 'd.martinez@data.com', priority: 'Medium', status: 'In Progress', assignee: 'Jordan Lee', assigneeAvatar: 'https://i.pravatar.cc/40?u=jordanlee', category: 'Data', tags: ['import', 'csv', 'data'], createdAt: '2024-06-10T17:00:00Z', updatedAt: '2024-06-11T09:30:00Z', comments: sampleComments('TF-017') },
  { id: 'TF-018', subject: 'Zapier integration stopped working', description: 'Our Zaps have not triggered for 3 days. The connection shows as valid in Zapier but no triggers are firing.', requesterName: 'Rachel Adams', requesterEmail: 'r.adams@marketing.co', priority: 'High', status: 'Open', assignee: 'Casey Nguyen', assigneeAvatar: 'https://i.pravatar.cc/40?u=caseynguyen', category: 'Integration', tags: ['zapier', 'automation', 'integration'], createdAt: '2024-06-11T11:00:00Z', updatedAt: '2024-06-11T11:00:00Z', comments: sampleComments('TF-018') },
  { id: 'TF-019', subject: 'Reports loading extremely slowly', description: 'The Reports page takes over 2 minutes to load for our account. Other pages load instantly. We have about 10,000 records.', requesterName: 'Chris Wilson', requesterEmail: 'c.wilson@enterprise.com', priority: 'Medium', status: 'Resolved', assignee: 'Drew Santos', assigneeAvatar: 'https://i.pravatar.cc/40?u=drewsantos', category: 'Performance', tags: ['performance', 'reports'], createdAt: '2024-06-09T10:00:00Z', updatedAt: '2024-06-10T16:00:00Z', comments: sampleComments('TF-019') },
  { id: 'TF-020', subject: 'Email notifications going to spam', description: 'All system emails are landing in my spam folder. I have added the sending address to my whitelist but it still happens.', requesterName: 'Amanda Foster', requesterEmail: 'a.foster@example.com', priority: 'Low', status: 'Open', assignee: 'Sam Chen', assigneeAvatar: 'https://i.pravatar.cc/40?u=samchen', category: 'Email', tags: ['email', 'spam', 'notifications'], createdAt: '2024-06-11T12:00:00Z', updatedAt: '2024-06-11T12:00:00Z', comments: sampleComments('TF-020') },
  { id: 'TF-021', subject: 'Cannot upload files larger than 10MB', description: 'The upload limit appears to be capped at 10MB but our plan should allow 100MB files. Getting a size error.', requesterName: 'Jason Lee', requesterEmail: 'j.lee@creative.studio', priority: 'Medium', status: 'In Progress', assignee: 'Taylor Pham', assigneeAvatar: 'https://i.pravatar.cc/40?u=taylorpham', category: 'Feature', tags: ['upload', 'files', 'limits'], createdAt: '2024-06-10T14:00:00Z', updatedAt: '2024-06-11T10:00:00Z', comments: sampleComments('TF-021') },
  { id: 'TF-022', subject: 'Audit log missing some user actions', description: 'Our compliance team noticed that certain user actions like bulk deletes are not appearing in the audit log.', requesterName: 'Patricia Howard', requesterEmail: 'p.howard@compliance.org', priority: 'High', status: 'Open', assignee: 'Morgan Kim', assigneeAvatar: 'https://i.pravatar.cc/40?u=morgankim', category: 'Security', tags: ['audit', 'compliance', 'security'], createdAt: '2024-06-11T08:00:00Z', updatedAt: '2024-06-11T08:00:00Z', comments: sampleComments('TF-022') },
  { id: 'TF-023', subject: 'Dashboard widgets not loading after login', description: 'After logging in I see the dashboard layout but all widgets show a loading spinner indefinitely. Hard refresh does not help.', requesterName: 'George Thompson', requesterEmail: 'g.thompson@example.com', priority: 'High', status: 'Resolved', assignee: 'Alex Rivera', assigneeAvatar: 'https://i.pravatar.cc/40?u=alexrivera', category: 'UI/UX', tags: ['dashboard', 'loading', 'bug'], createdAt: '2024-06-08T09:00:00Z', updatedAt: '2024-06-08T17:00:00Z', comments: sampleComments('TF-023') },
  { id: 'TF-024', subject: 'API documentation has broken code samples', description: 'Several code samples in the API docs return 404. Specifically the authentication and webhook sections.', requesterName: 'Natasha Rivera', requesterEmail: 'n.rivera@developer.com', priority: 'Low', status: 'Closed', assignee: 'Riley Okafor', assigneeAvatar: 'https://i.pravatar.cc/40?u=rileyokafor', category: 'Documentation', tags: ['api', 'docs'], createdAt: '2024-06-05T11:00:00Z', updatedAt: '2024-06-06T15:00:00Z', comments: sampleComments('TF-024') },
  { id: 'TF-025', subject: 'Custom fields not appearing in exports', description: 'We added 5 custom fields to our records but they are not included when we export data to CSV or Excel.', requesterName: 'Mark Davis', requesterEmail: 'm.davis@business.com', priority: 'Medium', status: 'Open', assignee: 'Jordan Lee', assigneeAvatar: 'https://i.pravatar.cc/40?u=jordanlee', category: 'Data', tags: ['custom-fields', 'export'], createdAt: '2024-06-11T15:00:00Z', updatedAt: '2024-06-11T15:00:00Z', comments: sampleComments('TF-025') },
  { id: 'TF-026', subject: 'Timezone settings not being respected', description: 'Even with my timezone set to EST, all timestamps show in UTC. This makes it confusing to track activity.', requesterName: 'Claire Bennett', requesterEmail: 'c.bennett@example.com', priority: 'Low', status: 'In Progress', assignee: 'Sam Chen', assigneeAvatar: 'https://i.pravatar.cc/40?u=samchen', category: 'Account', tags: ['timezone', 'settings'], createdAt: '2024-06-10T16:00:00Z', updatedAt: '2024-06-11T11:00:00Z', comments: sampleComments('TF-026') },
  { id: 'TF-027', subject: 'Subscription upgrade not processing', description: 'I tried to upgrade from Starter to Professional but the payment page shows an error and my plan has not changed.', requesterName: 'Ryan Cooper', requesterEmail: 'r.cooper@startup.com', priority: 'Urgent', status: 'Open', assignee: 'Morgan Kim', assigneeAvatar: 'https://i.pravatar.cc/40?u=morgankim', category: 'Billing', tags: ['billing', 'upgrade', 'payment'], createdAt: '2024-06-11T17:00:00Z', updatedAt: '2024-06-11T17:00:00Z', comments: sampleComments('TF-027') },
  { id: 'TF-028', subject: 'Keyboard shortcuts not working in editor', description: 'Standard shortcuts like Cmd+B for bold, Cmd+I for italic are not working in the rich text editor.', requesterName: 'Heather Collins', requesterEmail: 'h.collins@writer.net', priority: 'Low', status: 'Resolved', assignee: 'Casey Nguyen', assigneeAvatar: 'https://i.pravatar.cc/40?u=caseynguyen', category: 'UI/UX', tags: ['keyboard', 'editor', 'shortcuts'], createdAt: '2024-06-09T13:00:00Z', updatedAt: '2024-06-10T09:00:00Z', comments: sampleComments('TF-028') },
  { id: 'TF-029', subject: 'Third-party OAuth login not working', description: 'Trying to log in with Google OAuth but after authorizing I am redirected to an error page.', requesterName: 'Steven Clark', requesterEmail: 's.clark@example.com', priority: 'High', status: 'Open', assignee: 'Alex Rivera', assigneeAvatar: 'https://i.pravatar.cc/40?u=alexrivera', category: 'Authentication', tags: ['oauth', 'google', 'login'], createdAt: '2024-06-11T10:30:00Z', updatedAt: '2024-06-11T10:30:00Z', comments: sampleComments('TF-029') },
  { id: 'TF-030', subject: 'Feature request: batch rename records', description: 'Would love the ability to rename multiple records at once using find and replace. Currently have to do each one individually.', requesterName: 'Vanessa Moore', requesterEmail: 'v.moore@power-user.com', priority: 'Low', status: 'Closed', assignee: 'Taylor Pham', assigneeAvatar: 'https://i.pravatar.cc/40?u=taylorpham', category: 'Feature Request', tags: ['feature-request', 'bulk', 'rename'], createdAt: '2024-06-04T10:00:00Z', updatedAt: '2024-06-05T16:00:00Z', comments: sampleComments('TF-030') },
  { id: 'TF-031', subject: 'Password policy enforcement not working', description: 'Users are able to set passwords shorter than 8 characters despite our password policy requiring minimum 12 characters.', requesterName: 'Benjamin Wright', requesterEmail: 'b.wright@security.co', priority: 'Urgent', status: 'In Progress', assignee: 'Morgan Kim', assigneeAvatar: 'https://i.pravatar.cc/40?u=morgankim', category: 'Security', tags: ['security', 'password', 'policy'], createdAt: '2024-06-11T07:00:00Z', updatedAt: '2024-06-11T08:00:00Z', comments: sampleComments('TF-031') },
  { id: 'TF-032', subject: 'Notification preferences resetting randomly', description: 'My notification settings keep getting reset to defaults without any action on my part. Happens about every few days.', requesterName: 'Isabella Scott', requesterEmail: 'i.scott@example.com', priority: 'Medium', status: 'Open', assignee: 'Jordan Lee', assigneeAvatar: 'https://i.pravatar.cc/40?u=jordanlee', category: 'Account', tags: ['notifications', 'settings', 'bug'], createdAt: '2024-06-11T14:00:00Z', updatedAt: '2024-06-11T14:00:00Z', comments: sampleComments('TF-032') },
  { id: 'TF-033', subject: 'Print view formatting broken', description: 'When printing reports, the layout is completely broken - columns overlap and some content is cut off.', requesterName: 'Paul Anderson', requesterEmail: 'p.anderson@print.co', priority: 'Low', status: 'Resolved', assignee: 'Sam Chen', assigneeAvatar: 'https://i.pravatar.cc/40?u=samchen', category: 'UI/UX', tags: ['print', 'layout'], createdAt: '2024-06-07T11:00:00Z', updatedAt: '2024-06-08T14:00:00Z', comments: sampleComments('TF-033') },
  { id: 'TF-034', subject: 'Team workspace merging request', description: 'We acquired a company and need to merge their TicketFlow workspace with ours while keeping all historical data.', requesterName: 'Diana Evans', requesterEmail: 'd.evans@bigcorp.com', priority: 'High', status: 'In Progress', assignee: 'Alex Rivera', assigneeAvatar: 'https://i.pravatar.cc/40?u=alexrivera', category: 'Account', tags: ['workspace', 'migration', 'enterprise'], createdAt: '2024-06-10T10:00:00Z', updatedAt: '2024-06-11T13:00:00Z', comments: sampleComments('TF-034') },
  { id: 'TF-035', subject: 'Currency display incorrect for EU users', description: 'Prices are showing in USD for our European customers even when their region is set to EU. Need EUR display.', requesterName: 'François Dubois', requesterEmail: 'f.dubois@eu-company.fr', priority: 'Medium', status: 'Open', assignee: 'Taylor Pham', assigneeAvatar: 'https://i.pravatar.cc/40?u=taylorpham', category: 'Billing', tags: ['billing', 'currency', 'localization'], createdAt: '2024-06-11T12:30:00Z', updatedAt: '2024-06-11T12:30:00Z', comments: sampleComments('TF-035') },
  { id: 'TF-036', subject: 'GraphQL query returning null for nested objects', description: 'When querying nested relationships via GraphQL, the response returns null even though the data exists in the database.', requesterName: 'Yuki Tanaka', requesterEmail: 'y.tanaka@developer.jp', priority: 'High', status: 'Open', assignee: 'Casey Nguyen', assigneeAvatar: 'https://i.pravatar.cc/40?u=caseynguyen', category: 'API', tags: ['api', 'graphql', 'bug'], createdAt: '2024-06-11T09:30:00Z', updatedAt: '2024-06-11T09:30:00Z', comments: sampleComments('TF-036') },
  { id: 'TF-037', subject: 'Cannot remove payment method', description: 'There is no option to remove my old credit card even though I have added a new default payment method.', requesterName: 'Patricia Young', requesterEmail: 'p.young@example.com', priority: 'Low', status: 'Resolved', assignee: 'Riley Okafor', assigneeAvatar: 'https://i.pravatar.cc/40?u=rileyokafor', category: 'Billing', tags: ['billing', 'payment', 'card'], createdAt: '2024-06-08T15:00:00Z', updatedAt: '2024-06-09T10:00:00Z', comments: sampleComments('TF-037') },
  { id: 'TF-038', subject: 'Slack integration not posting to correct channel', description: 'Configured notifications to go to #support channel but they are posting to #general instead.', requesterName: 'Andrew Harris', requesterEmail: 'a.harris@team.com', priority: 'Medium', status: 'In Progress', assignee: 'Drew Santos', assigneeAvatar: 'https://i.pravatar.cc/40?u=drewsantos', category: 'Integration', tags: ['slack', 'integration', 'notifications'], createdAt: '2024-06-10T13:00:00Z', updatedAt: '2024-06-11T11:00:00Z', comments: sampleComments('TF-038') },
  { id: 'TF-039', subject: 'Data retention policy not being applied', description: 'We configured a 90-day data retention policy but records older than 90 days are still present in the system.', requesterName: 'Linda Thompson', requesterEmail: 'l.thompson@compliance.com', priority: 'High', status: 'Open', assignee: 'Morgan Kim', assigneeAvatar: 'https://i.pravatar.cc/40?u=morgankim', category: 'Data', tags: ['data', 'retention', 'compliance'], createdAt: '2024-06-11T08:30:00Z', updatedAt: '2024-06-11T08:30:00Z', comments: sampleComments('TF-039') },
  { id: 'TF-040', subject: 'Multi-language content not loading correctly', description: 'When switching the app language to Spanish, some UI elements remain in English and others show placeholder text.', requesterName: 'Carlos Mendez', requesterEmail: 'c.mendez@latam.com', priority: 'Medium', status: 'Resolved', assignee: 'Jordan Lee', assigneeAvatar: 'https://i.pravatar.cc/40?u=jordanlee', category: 'Localization', tags: ['i18n', 'language', 'spanish'], createdAt: '2024-06-07T14:00:00Z', updatedAt: '2024-06-09T16:00:00Z', comments: sampleComments('TF-040') },
  { id: 'TF-041', subject: 'Account suspended but payment is up to date', description: 'Received an account suspended notice but all payments are current. Please investigate and restore access urgently.', requesterName: 'Zoe Phillips', requesterEmail: 'z.phillips@business.com', priority: 'Urgent', status: 'In Progress', assignee: 'Alex Rivera', assigneeAvatar: 'https://i.pravatar.cc/40?u=alexrivera', category: 'Billing', tags: ['account', 'suspended', 'billing'], createdAt: '2024-06-11T06:00:00Z', updatedAt: '2024-06-11T07:00:00Z', comments: sampleComments('TF-041') },
  { id: 'TF-042', subject: 'Filter combinations producing wrong results', description: 'Using multiple filters simultaneously gives incorrect results. Single filters work fine but combinations are broken.', requesterName: 'Adam Gray', requesterEmail: 'a.gray@example.com', priority: 'Medium', status: 'Open', assignee: 'Sam Chen', assigneeAvatar: 'https://i.pravatar.cc/40?u=samchen', category: 'Feature', tags: ['filters', 'bug'], createdAt: '2024-06-11T13:30:00Z', updatedAt: '2024-06-11T13:30:00Z', comments: sampleComments('TF-042') },
  { id: 'TF-043', subject: 'Permission changes not taking effect immediately', description: 'After changing a user\'s role from Admin to Member, they can still access admin-only features until they log out and back in.', requesterName: 'Helen Carter', requesterEmail: 'h.carter@security.com', priority: 'High', status: 'Open', assignee: 'Morgan Kim', assigneeAvatar: 'https://i.pravatar.cc/40?u=morgankim', category: 'Security', tags: ['permissions', 'roles', 'security'], createdAt: '2024-06-11T10:00:00Z', updatedAt: '2024-06-11T10:00:00Z', comments: sampleComments('TF-043') },
  { id: 'TF-044', subject: 'Onboarding tutorial does not save progress', description: 'The onboarding tutorial resets to the beginning every time I return to complete it. Very frustrating.', requesterName: 'Oscar Miller', requesterEmail: 'o.miller@newuser.com', priority: 'Low', status: 'Closed', assignee: 'Riley Okafor', assigneeAvatar: 'https://i.pravatar.cc/40?u=rileyokafor', category: 'UI/UX', tags: ['onboarding', 'tutorial'], createdAt: '2024-06-03T09:00:00Z', updatedAt: '2024-06-04T12:00:00Z', comments: sampleComments('TF-044') },
  { id: 'TF-045', subject: 'Missing data after workspace migration', description: 'After migrating to a new workspace, approximately 200 records appear to be missing. Export from old workspace had 1,450 records.', requesterName: 'Nina Robertson', requesterEmail: 'n.robertson@company.com', priority: 'Urgent', status: 'In Progress', assignee: 'Alex Rivera', assigneeAvatar: 'https://i.pravatar.cc/40?u=alexrivera', category: 'Data', tags: ['migration', 'data-loss', 'urgent'], createdAt: '2024-06-11T05:00:00Z', updatedAt: '2024-06-11T06:30:00Z', comments: sampleComments('TF-045') },
  { id: 'TF-046', subject: 'Calendar integration showing wrong time zones', description: 'Synced events from Google Calendar appear 6 hours off in the app. My timezone settings appear to be correct.', requesterName: 'Aaron Fletcher', requesterEmail: 'a.fletcher@schedule.com', priority: 'Medium', status: 'Open', assignee: 'Taylor Pham', assigneeAvatar: 'https://i.pravatar.cc/40?u=taylorpham', category: 'Integration', tags: ['calendar', 'timezone', 'google'], createdAt: '2024-06-11T14:00:00Z', updatedAt: '2024-06-11T14:00:00Z', comments: sampleComments('TF-046') },
  { id: 'TF-047', subject: 'API key rotation causing service downtime', description: 'When we rotate API keys through the dashboard, there is a ~5 minute window where the old key stops working before the new one activates.', requesterName: 'Melissa Grant', requesterEmail: 'm.grant@devops.com', priority: 'High', status: 'Resolved', assignee: 'Drew Santos', assigneeAvatar: 'https://i.pravatar.cc/40?u=drewsantos', category: 'API', tags: ['api', 'keys', 'downtime'], createdAt: '2024-06-07T08:00:00Z', updatedAt: '2024-06-08T11:00:00Z', comments: sampleComments('TF-047') },
  { id: 'TF-048', subject: 'White screen after accepting team invite', description: 'Clicked on team invitation email link, entered my details, and after submitting I see just a white screen.', requesterName: 'Craig Morrison', requesterEmail: 'c.morrison@newteam.com', priority: 'High', status: 'Open', assignee: 'Jordan Lee', assigneeAvatar: 'https://i.pravatar.cc/40?u=jordanlee', category: 'Authentication', tags: ['invite', 'onboarding', 'bug'], createdAt: '2024-06-11T15:30:00Z', updatedAt: '2024-06-11T15:30:00Z', comments: sampleComments('TF-048') },
  { id: 'TF-049', subject: 'Recharts in reports not rendering on Safari', description: 'All charts in the reports section are blank on Safari 17. Chrome and Firefox work fine. Affects all chart types.', requesterName: 'Stephanie Long', requesterEmail: 's.long@safari-user.com', priority: 'Medium', status: 'In Progress', assignee: 'Casey Nguyen', assigneeAvatar: 'https://i.pravatar.cc/40?u=caseynguyen', category: 'UI/UX', tags: ['safari', 'charts', 'browser'], createdAt: '2024-06-10T12:00:00Z', updatedAt: '2024-06-11T14:00:00Z', comments: sampleComments('TF-049') },
  { id: 'TF-050', subject: 'Need HIPAA compliance documentation', description: 'We are in healthcare and need TicketFlow\'s HIPAA compliance documentation and BAA to complete our vendor assessment.', requesterName: 'Dr. James Norton', requesterEmail: 'j.norton@healthcare.org', priority: 'High', status: 'Open', assignee: 'Morgan Kim', assigneeAvatar: 'https://i.pravatar.cc/40?u=morgankim', category: 'Compliance', tags: ['hipaa', 'compliance', 'documentation'], createdAt: '2024-06-11T11:30:00Z', updatedAt: '2024-06-11T11:30:00Z', comments: sampleComments('TF-050') },
];

export const dashboardStats = {
  totalTickets: 50,
  openTickets: 21,
  resolvedToday: 6,
  avgResponseTime: '2.4h',
  totalTicketsTrend: 12,
  openTicketsTrend: -3,
  resolvedTodayTrend: 20,
  avgResponseTimeTrend: -8,
};

export const ticketVolumeData = [
  { day: 'Mon', tickets: 12 },
  { day: 'Tue', tickets: 18 },
  { day: 'Wed', tickets: 9 },
  { day: 'Thu', tickets: 24 },
  { day: 'Fri', tickets: 16 },
  { day: 'Sat', tickets: 6 },
  { day: 'Sun', tickets: 8 },
];

export const statusBreakdownData = [
  { name: 'Open', value: 21, color: '#7C5CFC' },
  { name: 'In Progress', value: 14, color: '#F59E0B' },
  { name: 'Resolved', value: 9, color: '#10B981' },
  { name: 'Closed', value: 6, color: '#6B7280' },
];

export const ticketsByCategoryData = [
  { category: 'Billing', count: 8 },
  { category: 'API', count: 6 },
  { category: 'Security', count: 6 },
  { category: 'Feature', count: 6 },
  { category: 'UI/UX', count: 5 },
  { category: 'Data', count: 4 },
  { category: 'Auth', count: 4 },
  { category: 'Other', count: 11 },
];

export const ticketsByAgentData = teamMembers.map(m => ({
  agent: m.name.split(' ')[0],
  open: m.openTickets,
  resolved: m.resolvedTickets,
}));
