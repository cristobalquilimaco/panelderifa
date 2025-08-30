import React from 'react';
import { Link } from 'react-router-dom';
import { Ticket, Users, CreditCard, Trophy, Star, Shield, Clock, Zap } from 'lucide-react';

const HomePage: React.FC = () => {
  const features = [
    {
      icon: <Ticket className="h-8 w-8" />,
      title: 'Generación de Tickets',
      description: 'Sistema automatizado de generación y asignación de tickets únicos'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Panel Informativo',
      description: 'Dashboard completo con estadísticas en tiempo real'
    },
    {
      icon: <CreditCard className="h-8 w-8" />,
      title: 'Órdenes de Compra',
      description: 'Gestión completa de pagos y verificación de comprobantes'
    },
    {
      icon: <Trophy className="h-8 w-8" />,
      title: 'Módulos Extras',
      description: 'Juegos interactivos y sistema de notificaciones'
    }
  ];

  const plans = [
    {
      name: 'Alquiler 1.000',
      tickets: '1.000 tickets',
      price: '$49.990',
      period: '/mes',
      features: ['Hasta 1.000 tickets', 'Panel básico', 'Soporte email']
    },
    {
      name: 'Alquiler 10.000',
      tickets: '10.000 tickets',
      price: '$149.990',
      period: '/mes',
      features: ['Hasta 10.000 tickets', 'Panel avanzado', 'Soporte prioritario', 'Reportes detallados'],
      popular: true
    },
    {
      name: 'Compra Ilimitada',
      tickets: 'Ilimitado',
      price: '$499.990',
      period: '/una vez',
      features: ['Tickets ilimitados', 'Panel completo', 'Soporte 24/7', 'Todas las funciones']
    }
  ];

  const clients = [
    'Empresa A', 'Fundación B', 'Club C', 'Organización D', 'Empresa E', 'Fundación F'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Automatiza tus rifas, gestiona y
            <span className="text-blue-200"> maximiza participación</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            La plataforma más completa para organizar rifas online con gestión automatizada de tickets, pagos y ganadores
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/buy-tickets"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Comprar Tickets
            </Link>
            <Link
              to="/register"
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Registrarse Gratis
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Características Principales</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Todo lo que necesitas para gestionar rifas profesionales de manera eficiente
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-shadow">
                <div className="text-blue-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Planes y Precios</h2>
            <p className="text-xl text-gray-600">Elige el plan que mejor se adapte a tus necesidades</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg p-8 relative ${
                  plan.popular ? 'ring-2 ring-blue-600 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Más Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.tickets}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600 ml-1">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Star className="h-5 w-5 text-green-500" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Seleccionar Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Requisitos para Arrancar</h2>
            <p className="text-xl text-gray-600">Todo lo que necesitas para comenzar</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl text-center">
              <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Registro Simple</h3>
              <p className="text-gray-600">Solo necesitas un email válido para comenzar</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl text-center">
              <Clock className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Configuración Rápida</h3>
              <p className="text-gray-600">Listo en menos de 5 minutos</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl text-center">
              <Zap className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Soporte Completo</h3>
              <p className="text-gray-600">Asistencia técnica incluida</p>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Clientes que Confían</h2>
            <p className="text-xl text-gray-600">Más de 100+ organizaciones confían en nosotros</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {clients.map((client, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm text-center">
                <div className="text-gray-400 font-semibold">{client}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;