import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  Users, 
  Ticket, 
  DollarSign, 
  TrendingUp,
  CheckCircle,
  XCircle,
  Crown,
  FileText,
  BarChart3,
  Settings
} from 'lucide-react';

interface DashboardStats {
  totalUsers: number;
  totalTickets: number;
  totalRevenue: number;
  raffleProgress: number;
  pendingPayments: number;
  topBuyers: Array<{ name: string; tickets: number; spent: number }>;
}

interface PaymentProof {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  ticketCount: number;
  amount: number;
  bankAccount: string;
  referenceNumber: string;
  status: 'pending' | 'approved' | 'rejected';
  uploadedAt: string;
}

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalTickets: 0,
    totalRevenue: 0,
    raffleProgress: 0,
    pendingPayments: 0,
    topBuyers: []
  });
  const [paymentProofs, setPaymentProofs] = useState<PaymentProof[]>([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDashboardStats();
    fetchPaymentProofs();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await fetch('/api/admin/stats', {
        headers: { Authorization: `Bearer ${localStorage.getItem('authToken')}` }
      });
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const fetchPaymentProofs = async () => {
    try {
      const response = await fetch('/api/admin/payment-proofs', {
        headers: { Authorization: `Bearer ${localStorage.getItem('authToken')}` }
      });
      if (response.ok) {
        const data = await response.json();
        setPaymentProofs(data);
      }
    } catch (error) {
      console.error('Error fetching payment proofs:', error);
    }
  };

  const handlePaymentAction = async (proofId: string, action: 'approve' | 'reject') => {
    setLoading(true);
    try {
      const response = await fetch(`/api/admin/payment-proofs/${proofId}/${action}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${localStorage.getItem('authToken')}` }
      });
      
      if (response.ok) {
        await fetchPaymentProofs();
        await fetchDashboardStats();
        alert(`Comprobante ${action === 'approve' ? 'aprobado' : 'rechazado'} exitosamente`);
      }
    } catch (error) {
      console.error(`Error ${action}ing payment:`, error);
    } finally {
      setLoading(false);
    }
  };

  const selectWinner = async () => {
    if (!confirm('¿Estás seguro de que quieres seleccionar un ganador? Esta acción no se puede deshacer.')) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/admin/select-winner', {
        method: 'POST',
        headers: { Authorization: `Bearer ${localStorage.getItem('authToken')}` }
      });
      
      if (response.ok) {
        const result = await response.json();
        alert(`¡Ganador seleccionado! Ticket #${result.winnerTicket} - ${result.winnerName}`);
        await fetchDashboardStats();
      }
    } catch (error) {
      console.error('Error selecting winner:', error);
    } finally {
      setLoading(false);
    }
  };

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Acceso Denegado</h1>
          <p className="text-gray-600">No tienes permisos para acceder a esta página</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Panel de Administración</h1>
          <p className="text-xl text-gray-600">Gestiona tu plataforma de rifas</p>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
              { id: 'payments', label: 'Pagos', icon: FileText },
              { id: 'settings', label: 'Configuración', icon: Settings }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {activeTab === 'dashboard' && (
          <div>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-600">Usuarios Totales</h3>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-50 p-3 rounded-lg">
                    <Ticket className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-600">Tickets Vendidos</h3>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalTickets}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-yellow-50 p-3 rounded-lg">
                    <DollarSign className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-600">Ingresos Totales</h3>
                    <p className="text-2xl font-bold text-gray-900">
                      ${stats.totalRevenue.toLocaleString('es-CL')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-600">Progreso Rifa</h3>
                    <p className="text-2xl font-bold text-gray-900">{stats.raffleProgress}%</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Progress Chart */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Progreso de la Rifa</h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Tickets vendidos</span>
                      <span>{stats.totalTickets} / 10,000</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${stats.raffleProgress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="pt-4">
                    <button
                      onClick={selectWinner}
                      disabled={loading || stats.raffleProgress < 50}
                      className="w-full bg-yellow-600 text-white py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
                    >
                      <Crown className="h-5 w-5" />
                      <span>Seleccionar Ganador</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Top Buyers */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Top 3 Compradores</h2>
                <div className="space-y-4">
                  {stats.topBuyers.map((buyer, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                          index === 0 ? 'bg-yellow-500' :
                          index === 1 ? 'bg-gray-400' :
                          'bg-orange-500'
                        }`}>
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{buyer.name}</p>
                          <p className="text-sm text-gray-600">{buyer.tickets} tickets</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">
                          ${buyer.spent.toLocaleString('es-CL')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'payments' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Gestión de Pagos</h2>
              <div className="bg-yellow-50 px-4 py-2 rounded-lg">
                <span className="text-yellow-800 font-semibold">
                  {paymentProofs.filter(p => p.status === 'pending').length} pendientes
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {paymentProofs.map((proof) => (
                <div key={proof.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1 mb-4 lg:mb-0">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{proof.userName}</h3>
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
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>Email: {proof.userEmail}</p>
                        <p>Tickets: {proof.ticketCount}</p>
                        <p>Monto: ${proof.amount.toLocaleString('es-CL')} CLP</p>
                        <p>Referencia: {proof.referenceNumber}</p>
                        <p>Banco: {proof.bankAccount}</p>
                        <p>Fecha: {new Date(proof.uploadedAt).toLocaleDateString('es-CL')}</p>
                      </div>
                    </div>
                    
                    {proof.status === 'pending' && (
                      <div className="flex space-x-3">
                        <button
                          onClick={() => handlePaymentAction(proof.id, 'approve')}
                          disabled={loading}
                          className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                        >
                          <CheckCircle className="h-4 w-4" />
                          <span>Aprobar</span>
                        </button>
                        <button
                          onClick={() => handlePaymentAction(proof.id, 'reject')}
                          disabled={loading}
                          className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                        >
                          <XCircle className="h-4 w-4" />
                          <span>Rechazar</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {paymentProofs.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 text-lg">No hay comprobantes de pago</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Configuración de la Rifa</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Título del Premio
                  </label>
                  <input
                    type="text"
                    defaultValue="Toyota Corolla Híbrido + Yamaha DT 175"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Precio por Ticket (CLP)
                  </label>
                  <input
                    type="number"
                    defaultValue={8000}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Total de Tickets
                  </label>
                  <input
                    type="number"
                    defaultValue={10000}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fecha de Inicio
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Fecha de Fin
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Guardar Cambios
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;