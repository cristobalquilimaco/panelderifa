import React, { useState } from 'react';
import { useRaffle } from '../contexts/RaffleContext';
import { useAuth } from '../contexts/AuthContext';
import { CreditCard, Ticket, Car } from 'lucide-react';
// import { FaMotorcycle } from "react-icons/fa";



const BuyTicketsPage: React.FC = () => {
  const { currentRaffle, bankAccounts, submitPaymentProof, loading } = useRaffle();
  const { user } = useAuth();
  const [selectedTickets, setSelectedTickets] = useState(1);
  const [selectedBank, setSelectedBank] = useState('');
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    referenceNumber: '',
    ticketCount: 1
  });

  const ticketPrice = currentRaffle?.ticketPrice || 8000;
  const totalAmount = selectedTickets * ticketPrice;

  const handleTicketSelection = (count: number) => {
    setSelectedTickets(count);
    setFormData(prev => ({ ...prev, ticketCount: count }));
  };

  const handleSubmitPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBank || !formData.referenceNumber) {
      alert('Por favor completa todos los campos requeridos');
      return;
    }

    await submitPaymentProof({
      userId: user?.id || 'guest',
      ticketCount: selectedTickets,
      amount: totalAmount,
      bankAccount: selectedBank,
      referenceNumber: formData.referenceNumber
    });

    alert('Comprobante enviado exitosamente. Será revisado en las próximas horas.');
    setFormData(prev => ({ ...prev, referenceNumber: '' }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Prize Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {currentRaffle?.prize || 'Toyota Corolla Híbrido + Yamaha DT 175'}
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                {currentRaffle?.description || 'Participa en esta increíble rifa y gana estos fantásticos premios'}
              </p>
              <div className="flex items-center space-x-6 text-lg">
                <div className="flex items-center space-x-2">
                  <Ticket className="h-5 w-5 text-blue-600" />
                  <span>Tickets disponibles: {(currentRaffle?.totalTickets || 10000) - (currentRaffle?.soldTickets || 0)}</span>
                </div>
                <div className="text-green-600 font-semibold">
                  ${ticketPrice.toLocaleString('es-CL')} CLP c/u
                </div>
              </div>
            </div>
            <div className="flex space-x-4">
              <div className="bg-blue-50 p-6 rounded-lg text-center">
                <Car className="h-16 w-16 text-blue-600 mx-auto mb-2" />
                <p className="font-semibold">Toyota Corolla Híbrido</p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg text-center">
                {/* <FaMotorcycle className="h-16 w-16 text-green-600 mx-auto mb-2" /> */}
                <p className="font-semibold">Yamaha DT 175</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Ticket Selection */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Seleccionar Tickets</h2>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[2, 10, 20, 50, 100, 200].map((count) => (
                <button
                  key={count}
                  onClick={() => handleTicketSelection(count)}
                  className={`py-3 px-4 rounded-lg border-2 font-semibold transition-colors ${
                    selectedTickets === count
                      ? 'border-blue-600 bg-blue-50 text-blue-600'
                      : 'border-gray-300 hover:border-blue-400'
                  }`}
                >
                  +{count}
                </button>
              ))}
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cantidad personalizada
              </label>
              <input
                type="number"
                min="1"
                max="1000"
                value={selectedTickets}
                onChange={(e) => handleTicketSelection(parseInt(e.target.value) || 1)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Resumen de Compra</h3>
              <div className="flex justify-between items-center mb-2">
                <span>Tickets seleccionados:</span>
                <span className="font-semibold">{selectedTickets}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span>Precio por ticket:</span>
                <span className="font-semibold">${ticketPrice.toLocaleString('es-CL')} CLP</span>
              </div>
              <div className="border-t border-blue-200 mt-4 pt-4">
                <div className="flex justify-between items-center text-xl font-bold text-blue-600">
                  <span>Total a pagar:</span>
                  <span>${totalAmount.toLocaleString('es-CL')} CLP</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Información de Pago</h2>

            {/* Bank Selection */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Selecciona cuenta bancaria</h3>
              <div className="space-y-3">
                {bankAccounts.map((bank) => (
                  <label key={bank.id} className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="bank"
                      value={bank.id}
                      checked={selectedBank === bank.id}
                      onChange={(e) => setSelectedBank(e.target.value)}
                      className="mr-3"
                    />
                    <div>
                      <div className="font-semibold">{bank.bank}</div>
                      <div className="text-sm text-gray-600">{bank.accountHolder} - {bank.accountType}</div>
                      <div className="text-sm text-gray-500">RUT: {bank.rut} | Cuenta: {bank.accountNumber}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmitPayment} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre completo
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Número de referencia del pago
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.referenceNumber}
                    onChange={(e) => setFormData(prev => ({ ...prev, referenceNumber: e.target.value }))}
                    placeholder="Ej: 123456789"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subir comprobante (DEMO - no se guarda archivo real)
                </label>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !selectedBank}
                className="w-full bg-blue-600 text-white py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                <CreditCard className="h-5 w-5" />
                <span>{loading ? 'Procesando...' : 'Confirmar Pago'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyTicketsPage;