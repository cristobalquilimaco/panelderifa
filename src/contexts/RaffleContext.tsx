import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Raffle, Ticket, PaymentProof, BankAccount, RaffleContextType } from '../types';
import { useAuth } from './AuthContext';

const RaffleContext = createContext<RaffleContextType | undefined>(undefined);

export const useRaffle = () => {
  const context = useContext(RaffleContext);
  if (!context) {
    throw new Error('useRaffle must be used within a RaffleProvider');
  }
  return context;
};

interface RaffleProviderProps {
  children: ReactNode;
}

export const RaffleProvider: React.FC<RaffleProviderProps> = ({ children }) => {
  const [currentRaffle, setCurrentRaffle] = useState<Raffle | null>(null);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [paymentProofs, setPaymentProofs] = useState<PaymentProof[]>([]);
  const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    fetchCurrentRaffle();
    fetchBankAccounts();
  }, []);

  useEffect(() => {
    if (user) {
      fetchUserTickets();
      fetchUserPaymentProofs();
    }
  }, [user]);

  const fetchCurrentRaffle = async () => {
    try {
      const response = await fetch('/api/raffles/current');
      if (response.ok) {
        const raffle = await response.json();
        setCurrentRaffle(raffle);
      }
    } catch (error) {
      console.error('Error fetching current raffle:', error);
    }
  };

  const fetchBankAccounts = async () => {
    try {
      const response = await fetch('/api/bank-accounts');
      if (response.ok) {
        const accounts = await response.json();
        setBankAccounts(accounts);
      }
    } catch (error) {
      console.error('Error fetching bank accounts:', error);
    }
  };

  const fetchUserTickets = async () => {
    if (!user) return;
    try {
      const response = await fetch('/api/tickets/user', {
        headers: { Authorization: `Bearer ${localStorage.getItem('authToken')}` }
      });
      if (response.ok) {
        const userTickets = await response.json();
        setTickets(userTickets);
      }
    } catch (error) {
      console.error('Error fetching user tickets:', error);
    }
  };

  const fetchUserPaymentProofs = async () => {
    if (!user) return;
    try {
      const response = await fetch('/api/payment-proofs/user', {
        headers: { Authorization: `Bearer ${localStorage.getItem('authToken')}` }
      });
      if (response.ok) {
        const proofs = await response.json();
        setPaymentProofs(proofs);
      }
    } catch (error) {
      console.error('Error fetching payment proofs:', error);
    }
  };

  const submitPaymentProof = async (proofData: Omit<PaymentProof, 'id' | 'uploadedAt' | 'status'>) => {
    setLoading(true);
    try {
      const response = await fetch('/api/payment-proofs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('authToken')}`
        },
        body: JSON.stringify(proofData)
      });

      if (response.ok) {
        await fetchUserPaymentProofs();
      }
    } catch (error) {
      console.error('Error submitting payment proof:', error);
    } finally {
      setLoading(false);
    }
  };

  const verifyTickets = async (email: string): Promise<Ticket[]> => {
    try {
      const response = await fetch(`/api/tickets/verify?email=${encodeURIComponent(email)}`);
      if (response.ok) {
        return await response.json();
      }
      return [];
    } catch (error) {
      console.error('Error verifying tickets:', error);
      return [];
    }
  };

  const buyTicketsWithGame = (count: number) => {
    // Simulación de compra de tickets con el juego
    const userTickets = tickets.filter(t => t.userId === user?.id).length;
    if (userTickets >= count) {
      // Usar tickets para jugar
      console.log(`Usando ${count} tickets para jugar`);
      // Simular resultado del juego
      const isWinner = Math.random() < 0.1; // 10% de probabilidad
      if (isWinner) {
        alert('¡Felicidades! ¡Has ganado un premio!');
      } else {
        alert('Suerte para la próxima vez');
      }
    }
  };

  return (
    <RaffleContext.Provider value={{
      currentRaffle,
      tickets,
      paymentProofs,
      bankAccounts,
      submitPaymentProof,
      verifyTickets,
      buyTicketsWithGame,
      loading
    }}>
      {children}
    </RaffleContext.Provider>
  );
};