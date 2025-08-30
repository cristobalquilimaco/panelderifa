import React, { useState } from 'react';
import { useRaffle } from '../contexts/RaffleContext';
import { Search, Ticket, Calendar, Trophy } from 'lucide-react';
import { Ticket as TicketType } from '../types';

const VerifyTicketsPage: React.FC = () => {
  const { verifyTickets } = useRaffle();
  const [email, setEmail] = useState('');
  const [tickets, setTickets] = useState<TicketType[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await verifyTickets(email);
      setTickets(result);
      setSearched(true);
    } catch (error) {
      console.error('Error verifying tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Verificar Tickets</h1>
            <p className="text-xl text-gray-600">
              Ingresa tu email para ver todos los tickets que has comprado
            </p>
          </div>

          <form onSubmit={handleVerify} className="mb-8">
            <div className="flex gap-4">
              <div className="flex-1">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Ingresa tu email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center space-x-2"
              >
                <Search className="h-5 w-5" />
                <span>{loading ? 'Buscando...' : 'Verificar'}</span>
              </button>
            </div>
          </form>

          {searched && (
            <div>
              {tickets.length > 0 ? (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">
                      Tus Tickets ({tickets.length})
                    </h2>
                    <div className="bg-blue-50 px-4 py-2 rounded-lg">
                      <span className="text-blue-600 font-semibold">
                        Total invertido: ${(tickets.length * 8000).toLocaleString('es-CL')} CLP
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {tickets.map((ticket) => (
                      <div
                        key={ticket.id}
                        className={`p-4 rounded-lg border-2 ${
                          ticket.status === 'winner'
                            ? 'border-yellow-400 bg-yellow-50'
                            : ticket.status === 'used'
                            ? 'border-gray-300 bg-gray-50'
                            : 'border-blue-300 bg-blue-50'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            {ticket.status === 'winner' ? (
                              <Trophy className="h-5 w-5 text-yellow-600" />
                            ) : (
                              <Ticket className="h-5 w-5 text-blue-600" />
                            )}
                            <span className="font-bold text-lg">#{ticket.number.toString().padStart(6, '0')}</span>
                          </div>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            ticket.status === 'winner'
                              ? 'bg-yellow-200 text-yellow-800'
                              : ticket.status === 'used'
                              ? 'bg-gray-200 text-gray-800'
                              : 'bg-green-200 text-green-800'
                          }`}>
                            {ticket.status === 'winner' ? 'GANADOR' : 
                             ticket.status === 'used' ? 'USADO' : 'ACTIVO'}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(ticket.purchaseDate).toLocaleDateString('es-CL')}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {tickets.some(t => t.status === 'winner') && (
                    <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                      <div className="flex items-center space-x-2 mb-2">
                        <Trophy className="h-6 w-6 text-yellow-600" />
                        <h3 className="text-xl font-bold text-yellow-800">¡Felicidades!</h3>
                      </div>
                      <p className="text-yellow-700">
                        Has ganado con uno o más de tus tickets. Te contactaremos pronto para coordinar la entrega del premio.
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Ticket className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">No se encontraron tickets</h3>
                  <p className="text-gray-500">
                    No hay tickets asociados a este email. ¿Quieres comprar algunos?
                  </p>
                  <button
                    onClick={() => window.location.href = '/buy-tickets'}
                    className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Comprar Tickets
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyTicketsPage;