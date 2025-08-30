import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useRaffle } from '../contexts/RaffleContext';
import { Ticket, DollarSign, Trophy, Play, RotateCcw, Upload } from 'lucide-react';

const UserDashboard: React.FC = () => {
  const { user } = useAuth();
  const { tickets, paymentProofs, buyTicketsWithGame } = useRaffle();
  const [gameTickets, setGameTickets] = useState(1);
  const [isSpinning, setIsSpinning] = useState(false);

  const userTickets = tickets.filter(t => t.userId === user?.id);
  const activeTickets = userTickets.filter(t => t.status === 'active');
  const winnerTickets = userTickets.filter(t => t.status === 'winner');

  const handleSpin = () => {
    if (activeTickets.length < gameTickets) {
      alert('No tienes suficientes tickets activos para jugar');
      return;
    }

    setIsSpinning(true);
    setTimeout(() => {
      buyTicketsWithGame(gameTickets);
      setIsSpinning(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Bienvenido, {user?.name}
          </h1>
          <p className="text-xl text-gray-600">Panel de usuario</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-50 p-3 rounded-lg">
                <Ticket className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-600">Tickets Totales</h3>
                <p className="text-2xl font-bold text-gray-900">{userTickets.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="bg-green-50 p-3 rounded-lg">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-600">Total Gastado</h3>
                <p className="text-2xl font-bold text-gray-900">
                  ${(user?.totalSpent || 0).toLocaleString('es-CL')}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="bg-yellow-50 p-3 rounded-lg">
                <Trophy className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-600">Premios Ganados</h3>
                <p className="text-2xl font-bold text-gray-900">{winnerTickets.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="bg-purple-50 p-3 rounded-lg">
                <Play className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-600">Tickets Activos</h3>
                <p className="text-2xl font-bold text-gray-900">{activeTickets.length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Game Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
              <Play className="h-6 w-6 text-purple-600" />
              <span>Juego Interactivo</span>
            </h2>

            <div className="text-center mb-6">
              <div className={`relative mx-auto w-32 h-32 rounded-full border-8 border-blue-600 flex items-center justify-center mb-4 ${isSpinning ? 'animate-spin' : ''}`}>
                <Trophy className="h-12 w-12 text-blue-600" />
              </div>
              <p className="text-gray-600 mb-4">
                Usa tus tickets para jugar y ganar premios adicionales
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tickets a apostar
                </label>
                <input
                  type="number"
                  min="1"
                  max={activeTickets.length}
                  value={gameTickets}
                  onChange={(e) => setGameTickets(parseInt(e.target.value) || 1)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <button
                onClick={handleSpin}
                disabled={isSpinning || activeTickets.length < gameTickets}
                className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                <RotateCcw className={`h-5 w-5 ${isSpinning ? 'animate-spin' : ''}`} />
                <span>{isSpinning ? 'Girando...' : 'Jugar Ahora'}</span>
              </button>
            </div>
          </div>

          {/* Payment Proofs */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
              <Upload className="h-6 w-6 text-green-600" />
              <span>Comprobantes de Pago</span>
            </h2>

            <div className="space-y-4">
              {paymentProofs.length > 0 ? (
                paymentProofs.map((proof) => (
                  <div key={proof.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold">Ref: {proof.referenceNumber}</p>
                        <p className="text-sm text-gray-600">{proof.ticketCount} tickets</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        proof.status === 'approved' 
                          ? 'bg-green-100 text-green-800'
                          : proof.status === 'rejected'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {proof.status === 'approved' ? 'Aprobado' : 
                         proof.status === 'rejected' ? 'Rechazado' : 'Pendiente'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">
                      ${proof.amount.toLocaleString('es-CL')} CLP
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No hay comprobantes enviados</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tickets History */}
        <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Historial de Tickets</h2>
          
          {userTickets.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {userTickets.map((ticket) => (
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
                  <div className="text-center">
                    <div className="text-xl font-bold mb-2">
                      #{ticket.number.toString().padStart(6, '0')}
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
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Ticket className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">No tienes tickets aún</p>
              <button
                onClick={() => window.location.href = '/buy-tickets'}
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Comprar Tickets
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;