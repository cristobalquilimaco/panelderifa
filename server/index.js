const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database simulation
let users = [
  {
    id: '1',
    email: 'user1@mail.com',
    password: 'pass123',
    role: 'user',
    name: 'Juan Pérez',
    phone: '+56 9 1234 5678',
    totalSpent: 64000,
    totalTickets: 8,
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    email: 'user2@mail.com',
    password: 'pass123',
    role: 'user',
    name: 'María González',
    phone: '+56 9 2345 6789',
    totalSpent: 40000,
    totalTickets: 5,
    createdAt: '2024-01-16T11:00:00Z'
  },
  {
    id: '3',
    email: 'user3@mail.com',
    password: 'pass123',
    role: 'user',
    name: 'Carlos Silva',
    phone: '+56 9 3456 7890',
    totalSpent: 32000,
    totalTickets: 4,
    createdAt: '2024-01-17T12:00:00Z'
  },
  {
    id: '4',
    email: 'user4@mail.com',
    password: 'pass123',
    role: 'user',
    name: 'Ana Rodríguez',
    phone: '+56 9 4567 8901',
    totalSpent: 16000,
    totalTickets: 2,
    createdAt: '2024-01-18T13:00:00Z'
  },
  {
    id: '5',
    email: 'admin@mail.com',
    password: 'admin123',
    role: 'admin',
    name: 'Administrador',
    phone: '+56 9 5678 9012',
    totalSpent: 0,
    totalTickets: 0,
    createdAt: '2024-01-10T09:00:00Z'
  }
];

let tickets = [
  { id: '1', number: 123456, userId: '1', raffleId: '1', purchaseDate: '2024-01-15T10:30:00Z', status: 'active' },
  { id: '2', number: 123457, userId: '1', raffleId: '1', purchaseDate: '2024-01-15T10:30:00Z', status: 'active' },
  { id: '3', number: 123458, userId: '1', raffleId: '1', purchaseDate: '2024-01-20T14:00:00Z', status: 'active' },
  { id: '4', number: 234567, userId: '2', raffleId: '1', purchaseDate: '2024-01-16T11:15:00Z', status: 'active' },
  { id: '5', number: 234568, userId: '2', raffleId: '1', purchaseDate: '2024-01-16T11:15:00Z', status: 'active' },
  { id: '6', number: 345678, userId: '3', raffleId: '1', purchaseDate: '2024-01-17T12:45:00Z', status: 'active' },
  { id: '7', number: 345679, userId: '3', raffleId: '1', purchaseDate: '2024-01-17T12:45:00Z', status: 'active' },
  { id: '8', number: 456789, userId: '4', raffleId: '1', purchaseDate: '2024-01-18T13:30:00Z', status: 'active' }
];

let paymentProofs = [
  {
    id: '1',
    userId: '1',
    userName: 'Juan Pérez',
    userEmail: 'user1@mail.com',
    ticketCount: 3,
    amount: 24000,
    bankAccount: 'Banco Falabella - Cuenta Vista',
    referenceNumber: 'REF123456',
    status: 'pending',
    uploadedAt: '2024-01-20T14:00:00Z'
  },
  {
    id: '2',
    userId: '2',
    userName: 'María González',
    userEmail: 'user2@mail.com',
    ticketCount: 2,
    amount: 16000,
    bankAccount: 'Banco de Chile - Cuenta Corriente',
    referenceNumber: 'REF234567',
    status: 'approved',
    uploadedAt: '2024-01-19T10:00:00Z',
    reviewedAt: '2024-01-19T15:00:00Z'
  },
  {
    id: '3',
    userId: '3',
    userName: 'Carlos Silva',
    userEmail: 'user3@mail.com',
    ticketCount: 1,
    amount: 8000,
    bankAccount: 'Banco Santander - Cuenta Vista',
    referenceNumber: 'REF345678',
    status: 'pending',
    uploadedAt: '2024-01-21T09:00:00Z'
  }
];

const raffles = [
  {
    id: '1',
    title: 'Mega Rifa 2025',
    description: 'Increíble rifa con premios espectaculares',
    prize: 'Toyota Corolla Híbrido + Yamaha DT 175',
    ticketPrice: 8000,
    totalTickets: 10000,
    soldTickets: 0,
    startDate: '2024-01-01T00:00:00Z',
    endDate: '2024-12-31T23:59:59Z',
    status: 'active'
  }
];

const bankAccounts = [
  {
    id: '1',
    bank: 'Banco Falabella',
    accountType: 'Cuenta Vista',
    accountNumber: '1234567890',
    accountHolder: 'VIP RIFAS LTDA',
    rut: '76.123.456-7'
  },
  {
    id: '2',
    bank: 'Banco de Chile',
    accountType: 'Cuenta Corriente',
    accountNumber: '0987654321',
    accountHolder: 'VIP RIFAS LTDA',
    rut: '76.123.456-7'
  },
  {
    id: '3',
    bank: 'Banco Santander',
    accountType: 'Cuenta Vista',
    accountNumber: '5555666677',
    accountHolder: 'VIP RIFAS LTDA',
    rut: '76.123.456-7'
  }
];

// Update sold tickets count
const updateSoldTickets = () => {
  const currentRaffle = raffles[0];
  currentRaffle.soldTickets = tickets.filter(t => t.raffleId === currentRaffle.id).length;
};

// Utility functions
const generateTicketNumber = () => {
  return Math.floor(100000 + Math.random() * 900000);
};

const generateId = () => {
  return Math.random().toString(36).substring(2, 15);
};

// Auth routes
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    const { password: _, ...userWithoutPassword } = user;
    res.json({ 
      token: `demo-token-${user.id}`, 
      user: userWithoutPassword 
    });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.post('/api/auth/register', (req, res) => {
  const { email, password, name, phone } = req.body;
  
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already exists' });
  }

  const newUser = {
    id: generateId(),
    email,
    password,
    role: 'user',
    name,
    phone,
    totalSpent: 0,
    totalTickets: 0,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  const { password: _, ...userWithoutPassword } = newUser;
  
  res.json({ 
    token: `demo-token-${newUser.id}`, 
    user: userWithoutPassword 
  });
});

app.get('/api/auth/profile', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const userId = token?.replace('demo-token-', '');
  const user = users.find(u => u.id === userId);
  
  if (user) {
    const { password: _, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  } else {
    res.status(401).json({ error: 'Invalid token' });
  }
});

// Raffle routes
app.get('/api/raffles/current', (req, res) => {
  updateSoldTickets();
  res.json(raffles[0]);
});

app.get('/api/bank-accounts', (req, res) => {
  res.json(bankAccounts);
});

// Ticket routes
app.get('/api/tickets/user', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const userId = token?.replace('demo-token-', '');
  const userTickets = tickets.filter(t => t.userId === userId);
  res.json(userTickets);
});

app.get('/api/tickets/verify', (req, res) => {
  const { email } = req.query;
  const user = users.find(u => u.email === email);
  
  if (user) {
    const userTickets = tickets.filter(t => t.userId === user.id);
    res.json(userTickets);
  } else {
    res.json([]);
  }
});

// Payment proof routes
app.get('/api/payment-proofs/user', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const userId = token?.replace('demo-token-', '');
  const userProofs = paymentProofs.filter(p => p.userId === userId);
  res.json(userProofs);
});

app.post('/api/payment-proofs', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const userId = token?.replace('demo-token-', '') || 'guest';
  const user = users.find(u => u.id === userId) || { name: 'Guest User', email: req.body.email || 'guest@mail.com' };

  const newProof = {
    id: generateId(),
    userId,
    userName: user.name,
    userEmail: user.email,
    ...req.body,
    status: 'pending',
    uploadedAt: new Date().toISOString()
  };

  paymentProofs.push(newProof);
  res.json(newProof);
});

// Admin routes
app.get('/api/admin/stats', (req, res) => {
  updateSoldTickets();
  
  const totalUsers = users.filter(u => u.role === 'user').length;
  const totalTickets = tickets.length;
  const totalRevenue = totalTickets * 8000;
  const raffleProgress = Math.min((totalTickets / 10000) * 100, 100);
  const pendingPayments = paymentProofs.filter(p => p.status === 'pending').length;
  
  const topBuyers = users
    .filter(u => u.role === 'user')
    .sort((a, b) => b.totalTickets - a.totalTickets)
    .slice(0, 3)
    .map(user => ({
      name: user.name,
      tickets: user.totalTickets,
      spent: user.totalSpent
    }));

  res.json({
    totalUsers,
    totalTickets,
    totalRevenue,
    raffleProgress,
    pendingPayments,
    topBuyers
  });
});

app.get('/api/admin/payment-proofs', (req, res) => {
  res.json(paymentProofs.sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()));
});

app.post('/api/admin/payment-proofs/:id/:action', (req, res) => {
  const { id, action } = req.params;
  const proof = paymentProofs.find(p => p.id === id);
  
  if (proof) {
    proof.status = action === 'approve' ? 'approved' : 'rejected';
    proof.reviewedAt = new Date().toISOString();
    
    if (action === 'approve') {
      // Generate tickets for the user
      const user = users.find(u => u.id === proof.userId);
      if (user) {
        for (let i = 0; i < proof.ticketCount; i++) {
          const newTicket = {
            id: generateId(),
            number: generateTicketNumber(),
            userId: proof.userId,
            raffleId: '1',
            purchaseDate: new Date().toISOString(),
            status: 'active'
          };
          tickets.push(newTicket);
        }
        
        // Update user stats
        user.totalSpent += proof.amount;
        user.totalTickets += proof.ticketCount;
      }
    }
    
    res.json(proof);
  } else {
    res.status(404).json({ error: 'Payment proof not found' });
  }
});

app.post('/api/admin/select-winner', (req, res) => {
  const activeTickets = tickets.filter(t => t.status === 'active');
  
  if (activeTickets.length === 0) {
    return res.status(400).json({ error: 'No active tickets available' });
  }

  const randomIndex = Math.floor(Math.random() * activeTickets.length);
  const winnerTicket = activeTickets[randomIndex];
  const winner = users.find(u => u.id === winnerTicket.userId);

  // Update ticket status
  winnerTicket.status = 'winner';

  res.json({
    winnerTicket: winnerTicket.number,
    winnerName: winner?.name || 'Unknown',
    winnerEmail: winner?.email || 'Unknown'
  });
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../dist')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Demo users loaded: ${users.length}`);
  console.log(`🎫 Demo tickets loaded: ${tickets.length}`);
  console.log(`💳 Demo payment proofs loaded: ${paymentProofs.length}`);
});