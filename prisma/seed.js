const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const tickets = [
  {
    ticketId: 'EW-1001',
    customerName: 'Priya Sharma',
    phoneNumber: '+91 98765 43210',
    orderNumber: 'ORD-2045',
    windowType: 'Sliding',
    issueCategory: 'Jammed Sliding Track',
    urgency: 'High',
    description: 'Balcony sliding window is jammed and will not open fully. Rollers appear worn and there is grinding noise when trying to slide. Needs urgent attention as this is the main balcony access.',
    status: 'Open',
    assignedTechnician: 'Unassigned',
    technicianNote: '',
    createdAt: new Date('2026-04-01T09:15:00Z'),
    updatedAt: new Date('2026-04-01T09:15:00Z'),
  },
  {
    ticketId: 'EW-1002',
    customerName: 'David Miller',
    phoneNumber: '+91 91234 56789',
    orderNumber: 'ORD-1988',
    windowType: 'Casement',
    issueCategory: 'Lock/Handle Repair',
    urgency: 'Medium',
    description: 'Master bedroom casement window handle is loose and the locking mechanism does not engage properly. Handle wobbles when turned.',
    status: 'Technician Assigned',
    assignedTechnician: 'Rajesh Kumar',
    technicianNote: 'Customer available after 2 PM on weekdays. Carry replacement handle set.',
    createdAt: new Date('2026-04-02T11:30:00Z'),
    updatedAt: new Date('2026-04-03T08:45:00Z'),
  },
  {
    ticketId: 'EW-1003',
    customerName: 'Anita Desai',
    phoneNumber: '+91 99887 76655',
    orderNumber: 'ORD-2102',
    windowType: 'Bay Window',
    issueCategory: 'Broken Glass',
    urgency: 'High',
    description: 'Cracked double-glazed pane on the living room bay window. Crack is spreading from the bottom corner. Suspected thermal stress. Customer concerned about safety.',
    status: 'In Progress',
    assignedTechnician: 'Arun V.',
    technicianNote: 'Measurement taken on site. Replacement double-glazed unit ordered (size 1200x900). ETA 2 days.',
    createdAt: new Date('2026-04-03T14:00:00Z'),
    updatedAt: new Date('2026-04-05T10:20:00Z'),
  },
  {
    ticketId: 'EW-1004',
    customerName: 'Mohammed Farooq',
    phoneNumber: '+91 90123 45678',
    orderNumber: 'ORD-1875',
    windowType: 'Tilt & Turn',
    issueCategory: 'Alignment Issue',
    urgency: 'Low',
    description: 'Tilt & turn window in the study does not sit flush when closed. There is a small gap at the top corner causing a draft.',
    status: 'Open',
    assignedTechnician: 'Unassigned',
    technicianNote: '',
    createdAt: new Date('2026-04-04T08:10:00Z'),
    updatedAt: new Date('2026-04-04T08:10:00Z'),
  },
  {
    ticketId: 'EW-1005',
    customerName: 'Sneha Patel',
    phoneNumber: '+91 97654 32109',
    orderNumber: 'ORD-2210',
    windowType: 'French Door',
    issueCategory: 'Water/Air Leakage',
    urgency: 'High',
    description: 'Water seepage during rain from the bottom seal of the French door leading to the patio. Floor gets wet near the threshold. Also noticeable air draft.',
    status: 'Technician Assigned',
    assignedTechnician: 'Suresh M.',
    technicianNote: 'Inspect weatherstripping and threshold seal. Possible seal replacement required.',
    createdAt: new Date('2026-04-05T16:45:00Z'),
    updatedAt: new Date('2026-04-06T09:00:00Z'),
  },
  {
    ticketId: 'EW-1006',
    customerName: 'Robert Chen',
    phoneNumber: '+91 93456 78901',
    orderNumber: 'ORD-2001',
    windowType: 'Sliding',
    issueCategory: 'Lock/Handle Repair',
    urgency: 'Medium',
    description: 'Sliding window lock in the kitchen is stuck and the key will not turn. Customer unable to secure the window at night.',
    status: 'Resolved',
    assignedTechnician: 'Karthik R.',
    technicianNote: 'Replaced faulty lock cylinder and lubricated mechanism. Tested with customer - working smoothly.',
    createdAt: new Date('2026-03-28T10:00:00Z'),
    updatedAt: new Date('2026-04-02T15:30:00Z'),
  },
  {
    ticketId: 'EW-1007',
    customerName: 'Lakshmi Nair',
    phoneNumber: '+91 94567 89012',
    orderNumber: 'ORD-2155',
    windowType: 'Casement',
    issueCategory: 'Water/Air Leakage',
    urgency: 'Medium',
    description: 'Wind noise and slight water ingress around the casement window frame in the guest bedroom during heavy rain. Gasket looks worn out.',
    status: 'In Progress',
    assignedTechnician: 'Rajesh Kumar',
    technicianNote: 'Gasket replacement in progress. Ordered matching EPDM gasket strip.',
    createdAt: new Date('2026-04-06T07:50:00Z'),
    updatedAt: new Date('2026-04-07T11:10:00Z'),
  },
  {
    ticketId: 'EW-1008',
    customerName: 'James Wilson',
    phoneNumber: '+91 95678 90123',
    orderNumber: 'ORD-2090',
    windowType: 'Sliding',
    issueCategory: 'Jammed Sliding Track',
    urgency: 'Low',
    description: 'Ground floor sliding window is stiff to operate. Track has dirt buildup and one roller seems slightly misaligned. Not urgent but would like it serviced.',
    status: 'Resolved',
    assignedTechnician: 'Arun V.',
    technicianNote: 'Cleaned track, realigned rollers, and applied silicone lubricant. Window sliding smoothly now.',
    createdAt: new Date('2026-03-25T13:20:00Z'),
    updatedAt: new Date('2026-03-29T17:00:00Z'),
  },
];

async function main() {
  console.log('Seeding Emerald Windows service tickets...');
  for (const ticket of tickets) {
    await prisma.ticket.upsert({
      where: { ticketId: ticket.ticketId },
      update: ticket,
      create: ticket,
    });
  }
  console.log(`Seeded ${tickets.length} tickets.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
