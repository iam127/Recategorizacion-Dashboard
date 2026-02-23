import React, { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ComposedChart } from 'recharts';
import { TrendingUp, TrendingDown, Users, FileText, AlertCircle, Download, Filter, Search, Calendar, RefreshCw, ChevronDown, ArrowUpRight, ArrowDownRight, Minus, BarChart3, LayoutGrid, Activity, MapPin, Clock, CheckCircle, XCircle, Eye, Share2 } from 'lucide-react';

// Datos expandidos y mejorados
const resumenData = {
  totalClientes: 8547,
  recategorizados: 1234,
  porcentajeRecategorizacion: 14.4,
  sinCambio: 7313,
  pendientesRevision: 47,
  distribucionAntes: {
    A1: 3200,
    A2: 2847,
    B: 2500
  },
  distribucionDespues: {
    A1: 3450,
    A2: 2797,
    B: 2300
  },
  cambiosPorTipo: [
    { tipo: 'A2 → A1', cantidad: 500, porcentaje: 40.5, impacto: 'Alto', color: '#0066CC' },
    { tipo: 'B → A2', cantidad: 350, porcentaje: 28.4, impacto: 'Medio', color: '#00A3E0' },
    { tipo: 'A1 → A2', cantidad: 250, porcentaje: 20.3, impacto: 'Medio', color: '#6C757D' },
    { tipo: 'A2 → B', cantidad: 134, porcentaje: 10.8, impacto: 'Bajo', color: '#ADB5BD' }
  ],
  proyeccion: [
    { mes: 'Feb 26', actual: 1234, proyectado: 1234 },
    { mes: 'Mar 26', actual: null, proyectado: 1580 },
    { mes: 'Abr 26', actual: null, proyectado: 1850 }
  ]
};

const detalleClientes = [
  { id: '00123456', nombre: 'COMERCIAL LOS PINOS SAC', zona: 'Norte', catAnterior: 'A2', catNueva: 'A1', consumo: 1850, consumoAnterior: 1200, variacion: 54.2, justificacion: 'Incremento consumo >30% últimos 6 meses', estado: 'Aprobado', fechaRevision: '2026-02-15', prioridad: 'Alta' },
  { id: '00234567', nombre: 'RESTAURANT EL FOGÓN', zona: 'Centro', catAnterior: 'B', catNueva: 'A2', consumo: 780, consumoAnterior: 450, variacion: 73.3, justificacion: 'Cambio de uso residencial a comercial', estado: 'Pendiente', fechaRevision: '2026-02-18', prioridad: 'Media' },
  { id: '00345678', nombre: 'INDUSTRY TECH PERU', zona: 'Sur', catAnterior: 'A1', catNueva: 'A1', consumo: 2100, consumoAnterior: 2050, variacion: 2.4, justificacion: 'Mantiene consumo industrial estable', estado: 'Sin cambio', fechaRevision: '2026-02-10', prioridad: 'Baja' },
  { id: '00456789', nombre: 'PANADERÍA SAN MARTÍN', zona: 'Este', catAnterior: 'A2', catNueva: 'B', consumo: 320, consumoAnterior: 580, variacion: -44.8, justificacion: 'Reducción actividad comercial significativa', estado: 'Aprobado', fechaRevision: '2026-02-12', prioridad: 'Alta' },
  { id: '00567890', nombre: 'CONDOMINIO VISTA ALEGRE', zona: 'Oeste', catAnterior: 'A1', catNueva: 'A2', consumo: 950, consumoAnterior: 1380, variacion: -31.2, justificacion: 'Disminución consumo promedio por vacancia', estado: 'Aprobado', fechaRevision: '2026-02-14', prioridad: 'Media' },
  { id: '00678901', nombre: 'HOTEL EJECUTIVO', zona: 'Centro', catAnterior: 'A2', catNueva: 'A1', consumo: 1680, consumoAnterior: 1100, variacion: 52.7, justificacion: 'Expansión operaciones hoteleras', estado: 'Aprobado', fechaRevision: '2026-02-16', prioridad: 'Alta' },
  { id: '00789012', nombre: 'CLINICA SALUD TOTAL', zona: 'Norte', catAnterior: 'A1', catNueva: 'A1', consumo: 2350, consumoAnterior: 2280, variacion: 3.1, justificacion: 'Mantiene consumo médico dentro de rango', estado: 'Sin cambio', fechaRevision: '2026-02-11', prioridad: 'Baja' },
  { id: '00890123', nombre: 'SUPERMERCADO EXPRESS', zona: 'Sur', catAnterior: 'B', catNueva: 'A2', consumo: 890, consumoAnterior: 520, variacion: 71.2, justificacion: 'Incremento por ampliación de local comercial', estado: 'Pendiente', fechaRevision: '2026-02-19', prioridad: 'Media' },
  { id: '00901234', nombre: 'LABORATORIO QUÍMICO SAC', zona: 'Norte', catAnterior: 'A1', catNueva: 'A1', consumo: 2180, consumoAnterior: 2100, variacion: 3.8, justificacion: 'Consumo industrial estable', estado: 'Sin cambio', fechaRevision: '2026-02-13', prioridad: 'Baja' },
  { id: '01012345', nombre: 'CENTRO COMERCIAL PLAZA', zona: 'Centro', catAnterior: 'A2', catNueva: 'A1', consumo: 1920, consumoAnterior: 1350, variacion: 42.2, justificacion: 'Apertura nuevas tiendas, incremento sustancial', estado: 'Pendiente', fechaRevision: '2026-02-20', prioridad: 'Alta' }
];

const evolucionData = [
  { mes: 'Ago 25', A1: 3180, A2: 2870, B: 2497, total: 8547 },
  { mes: 'Sep 25', A1: 3220, A2: 2850, B: 2477, total: 8547 },
  { mes: 'Oct 25', A1: 3280, A2: 2820, B: 2447, total: 8547 },
  { mes: 'Nov 25', A1: 3350, A2: 2800, B: 2397, total: 8547 },
  { mes: 'Dic 25', A1: 3400, A2: 2810, B: 2337, total: 8547 },
  { mes: 'Ene 26', A1: 3450, A2: 2797, B: 2300, total: 8547 }
];

const distribucionZonas = [
  { zona: 'Norte', A1: 890, A2: 670, B: 540, total: 2100 },
  { zona: 'Sur', A1: 720, A2: 580, B: 480, total: 1780 },
  { zona: 'Centro', A1: 650, A2: 550, B: 420, total: 1620 },
  { zona: 'Este', A1: 590, A2: 497, B: 380, total: 1467 },
  { zona: 'Oeste', A1: 600, A2: 500, B: 480, total: 1580 }
];

const performanceData = [
  { categoria: 'Velocidad Procesamiento', valor: 92 },
  { categoria: 'Precisión Reglas', valor: 95 },
  { categoria: 'Cobertura Datos', valor: 98 },
  { categoria: 'Validación', valor: 88 },
  { categoria: 'Compliance', valor: 100 }
];

const RecategorizacionDashboard = () => {
  const [activeTab, setActiveTab] = useState('resumen');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterZona, setFilterZona] = useState('Todas');
  const [filterEstado, setFilterEstado] = useState('Todos');
  const [filterPrioridad, setFilterPrioridad] = useState('Todas');
  const [selectedPeriod, setSelectedPeriod] = useState('6m');
  const [viewMode, setViewMode] = useState('tabla'); // tabla o tarjetas

  const COLORS = {
    primary: '#0066CC',
    secondary: '#00A3E0',
    success: '#28A745',
    warning: '#FFA500',
    danger: '#DC3545',
    info: '#17A2B8',
    dark: '#2C3E50',
    light: '#F8F9FA',
    A1: '#0066CC',
    A2: '#00A3E0',
    B: '#6C757D',
    gradient1: 'linear-gradient(135deg, #0066CC 0%, #00A3E0 100%)',
    gradient2: 'linear-gradient(135deg, #00A3E0 0%, #28A745 100%)',
    gradient3: 'linear-gradient(135deg, #FFA500 0%, #DC3545 100%)'
  };

  const filteredClientes = useMemo(() => {
    return detalleClientes.filter(cliente => {
      const matchSearch = cliente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cliente.id.includes(searchTerm);
      const matchZona = filterZona === 'Todas' || cliente.zona === filterZona;
      const matchEstado = filterEstado === 'Todos' || cliente.estado === filterEstado;
      const matchPrioridad = filterPrioridad === 'Todas' || cliente.prioridad === filterPrioridad;
      return matchSearch && matchZona && matchEstado && matchPrioridad;
    });
  }, [searchTerm, filterZona, filterEstado, filterPrioridad]);

  const distribucionPieData = [
    { name: 'Categoría A1', value: resumenData.distribucionDespues.A1, color: COLORS.A1 },
    { name: 'Categoría A2', value: resumenData.distribucionDespues.A2, color: COLORS.A2 },
    { name: 'Categoría B', value: resumenData.distribucionDespues.B, color: COLORS.B }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          background: 'rgba(255, 255, 255, 0.98)',
          border: '1px solid #E1E8ED',
          borderRadius: '8px',
          padding: '1rem',
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
        }}>
          <p style={{ margin: '0 0 0.5rem 0', fontWeight: '600', color: '#2C3E50', fontSize: '0.875rem' }}>{label}</p>
          {payload.map((entry, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <div style={{ width: '12px', height: '12px', background: entry.color, borderRadius: '2px' }}></div>
              <span style={{ fontSize: '0.8125rem', color: '#6C757D' }}>{entry.name}:</span>
              <span style={{ fontSize: '0.8125rem', fontWeight: '600', color: '#2C3E50' }}>{entry.value.toLocaleString()}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #F5F7FA 0%, #E9ECEF 100%)',
      fontFamily: '"Inter", "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif',
      color: '#2C3E50'
    }}>
      {/* Enhanced Top Navigation */}
      <div style={{
        background: 'white',
        borderBottom: '1px solid #E1E8ED',
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
      }}>
        <div style={{ 
          maxWidth: '1600px', 
          margin: '0 auto',
          padding: '1.25rem 2rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{
                width: '56px',
                height: '56px',
                background: COLORS.gradient1,
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: '700',
                fontSize: '1.5rem',
                boxShadow: '0 4px 12px rgba(0, 102, 204, 0.3)'
              }}>
                C
              </div>
              <div>
                <div style={{ 
                  fontSize: '0.6875rem', 
                  color: '#6C757D', 
                  textTransform: 'uppercase', 
                  letterSpacing: '1px',
                  fontWeight: '600',
                  marginBottom: '0.25rem'
                }}>
                  CONTUGAS • ÁREA DE FACTURACIÓN
                </div>
                <div style={{ fontSize: '1.375rem', fontWeight: '700', color: '#2C3E50', letterSpacing: '-0.5px' }}>
                  Recategorización Volumétrica
                </div>
                <div style={{ 
                  marginTop: '0.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  fontSize: '0.8125rem',
                  color: '#6C757D'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                    <Calendar size={14} />
                    <span>Feb - Abr 2026</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                    <Clock size={14} />
                    <span>Última actualización: Hoy 10:30 AM</span>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <button style={{
                background: 'white',
                border: '1px solid #E1E8ED',
                borderRadius: '8px',
                padding: '0.625rem 1rem',
                color: '#6C757D',
                fontSize: '0.875rem',
                fontWeight: '500',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'all 0.2s ease'
              }}>
                <Share2 size={16} />
                Compartir
              </button>
              <button style={{
                background: 'white',
                border: '1px solid #E1E8ED',
                borderRadius: '8px',
                padding: '0.625rem 1rem',
                color: '#6C757D',
                fontSize: '0.875rem',
                fontWeight: '500',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'all 0.2s ease'
              }}>
                <RefreshCw size={16} />
                Actualizar
              </button>
              <button style={{
                background: COLORS.gradient1,
                border: 'none',
                borderRadius: '8px',
                padding: '0.75rem 1.5rem',
                color: 'white',
                fontSize: '0.875rem',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 12px rgba(0, 102, 204, 0.3)',
                transition: 'all 0.2s ease'
              }}>
                <Download size={18} />
                Exportar Todo
              </button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1600px', margin: '0 auto', padding: '2rem' }}>
        {/* Enhanced Tabs */}
        <div style={{
          background: 'white',
          borderRadius: '12px',
          marginBottom: '2rem',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          padding: '0.625rem',
          display: 'flex',
          gap: '0.5rem'
        }}>
          {[
            { id: 'resumen', label: 'Resumen Ejecutivo', icon: <BarChart3 size={18} /> },
            { id: 'detalle', label: 'Análisis Detallado', icon: <FileText size={18} /> },
            { id: 'evolucion', label: 'Evolución Temporal', icon: <Activity size={18} /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1,
                background: activeTab === tab.id ? COLORS.gradient1 : 'transparent',
                border: 'none',
                borderRadius: '8px',
                padding: '1rem 1.5rem',
                color: activeTab === tab.id ? 'white' : '#6C757D',
                fontSize: '0.9375rem',
                fontWeight: activeTab === tab.id ? '600' : '500',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.625rem',
                boxShadow: activeTab === tab.id ? '0 4px 12px rgba(0, 102, 204, 0.25)' : 'none'
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* RESUMEN TAB */}
        {activeTab === 'resumen' && (
          <div style={{ animation: 'fadeIn 0.4s ease-in-out' }}>
            {/* Enhanced KPI Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              {[
                { 
                  label: 'Total Clientes', 
                  value: resumenData.totalClientes.toLocaleString(),
                  sublabel: 'Base activa',
                  change: '+2.3%',
                  changeLabel: 'vs mes anterior',
                  trend: 'up',
                  icon: <Users size={32} />,
                  color: COLORS.primary,
                  bgGradient: 'linear-gradient(135deg, rgba(0, 102, 204, 0.1) 0%, rgba(0, 163, 224, 0.05) 100%)'
                },
                { 
                  label: 'Recategorizados', 
                  value: resumenData.recategorizados.toLocaleString(),
                  sublabel: `${resumenData.porcentajeRecategorizacion}% del total`,
                  change: '+234',
                  changeLabel: 'nuevos este mes',
                  trend: 'up',
                  icon: <TrendingUp size={32} />,
                  color: COLORS.success,
                  bgGradient: 'linear-gradient(135deg, rgba(40, 167, 69, 0.1) 0%, rgba(40, 167, 69, 0.05) 100%)'
                },
                { 
                  label: 'Sin Cambios', 
                  value: resumenData.sinCambio.toLocaleString(),
                  sublabel: `${((resumenData.sinCambio / resumenData.totalClientes) * 100).toFixed(1)}% del total`,
                  change: 'Estable',
                  changeLabel: 'mantienen categoría',
                  trend: 'neutral',
                  icon: <Minus size={32} />,
                  color: COLORS.info,
                  bgGradient: 'linear-gradient(135deg, rgba(23, 162, 184, 0.1) 0%, rgba(23, 162, 184, 0.05) 100%)'
                },
                { 
                  label: 'Pendientes', 
                  value: resumenData.pendientesRevision,
                  sublabel: 'Requieren revisión',
                  change: '-8',
                  changeLabel: 'vs semana anterior',
                  trend: 'down',
                  icon: <AlertCircle size={32} />,
                  color: COLORS.warning,
                  bgGradient: 'linear-gradient(135deg, rgba(255, 165, 0, 0.1) 0%, rgba(255, 165, 0, 0.05) 100%)'
                }
              ].map((kpi, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'white',
                    borderRadius: '16px',
                    padding: '2rem',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                    border: '1px solid #F0F2F5',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 12px 28px rgba(0,0,0,0.12)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '140px',
                    height: '140px',
                    background: kpi.bgGradient,
                    borderRadius: '0 16px 0 100%',
                    opacity: 0.6
                  }}></div>
                  
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                      <div>
                        <div style={{ 
                          color: '#6C757D', 
                          fontSize: '0.8125rem', 
                          fontWeight: '600', 
                          textTransform: 'uppercase', 
                          letterSpacing: '0.5px',
                          marginBottom: '0.5rem'
                        }}>
                          {kpi.label}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: '#ADB5BD' }}>
                          {kpi.sublabel}
                        </div>
                      </div>
                      <div style={{
                        padding: '0.75rem',
                        borderRadius: '12px',
                        background: kpi.bgGradient,
                        color: kpi.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {kpi.icon}
                      </div>
                    </div>
                    
                    <div style={{ fontSize: '2.75rem', fontWeight: '800', color: '#2C3E50', marginBottom: '1rem', letterSpacing: '-1px' }}>
                      {kpi.value}
                    </div>
                    
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem 0.75rem',
                      background: kpi.trend === 'up' 
                        ? 'rgba(40, 167, 69, 0.1)' 
                        : kpi.trend === 'down' 
                        ? 'rgba(220, 53, 69, 0.1)'
                        : 'rgba(108, 117, 125, 0.1)',
                      borderRadius: '8px',
                      width: 'fit-content'
                    }}>
                      {kpi.trend === 'up' && <ArrowUpRight size={16} style={{ color: COLORS.success }} />}
                      {kpi.trend === 'down' && <ArrowDownRight size={16} style={{ color: COLORS.danger }} />}
                      {kpi.trend === 'neutral' && <Minus size={16} style={{ color: COLORS.info }} />}
                      <span style={{
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: kpi.trend === 'up' 
                          ? COLORS.success 
                          : kpi.trend === 'down' 
                          ? COLORS.danger
                          : COLORS.info
                      }}>
                        {kpi.change}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: '#6C757D' }}>
                        {kpi.changeLabel}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Section */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1.5fr 1fr',
              gap: '2rem',
              marginBottom: '2rem'
            }}>
              {/* Cambios por Tipo - Enhanced */}
              <div style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                border: '1px solid #F0F2F5'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', fontWeight: '700', color: '#2C3E50' }}>
                      Distribución de Cambios por Tipo
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.8125rem', color: '#6C757D' }}>
                      Análisis de {resumenData.recategorizados.toLocaleString()} recategorizaciones
                    </p>
                  </div>
                  <div style={{
                    padding: '0.5rem 1rem',
                    background: 'rgba(0, 102, 204, 0.1)',
                    borderRadius: '8px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    color: COLORS.primary
                  }}>
                    Activo
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={resumenData.cambiosPorTipo} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#F0F2F5" />
                    <XAxis type="number" stroke="#ADB5BD" style={{ fontSize: '0.75rem' }} />
                    <YAxis 
                      type="category" 
                      dataKey="tipo" 
                      stroke="#6C757D" 
                      style={{ fontSize: '0.875rem', fontWeight: '500' }}
                      width={100}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="cantidad" radius={[0, 8, 8, 0]}>
                      {resumenData.cambiosPorTipo.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Distribución Actual con métricas */}
              <div style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                border: '1px solid #F0F2F5'
              }}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', fontWeight: '700', color: '#2C3E50' }}>
                    Distribución Actual
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.8125rem', color: '#6C757D' }}>
                    Por categoría de consumo
                  </p>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={distribucionPieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${(percent * 100).toFixed(1)}%`}
                      outerRadius={85}
                      innerRadius={45}
                      fill="#8884d8"
                      dataKey="value"
                      paddingAngle={2}
                    >
                      {distribucionPieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {distribucionPieData.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: '16px', height: '16px', background: item.color, borderRadius: '4px' }}></div>
                        <span style={{ fontSize: '0.875rem', color: '#6C757D', fontWeight: '500' }}>{item.name}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.9375rem', fontWeight: '700', color: '#2C3E50' }}>
                          {item.value.toLocaleString()}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: '#ADB5BD' }}>
                          ({((item.value / resumenData.totalClientes) * 100).toFixed(1)}%)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Distribución Geográfica Mejorada */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '2rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              border: '1px solid #F0F2F5',
              marginBottom: '2rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', fontWeight: '700', color: '#2C3E50' }}>
                    Distribución Geográfica por Zona
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.8125rem', color: '#6C757D' }}>
                    Comparativa de categorías en zonas de servicio
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {['A1', 'A2', 'B'].map((cat, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ 
                        width: '12px', 
                        height: '12px', 
                        background: cat === 'A1' ? COLORS.A1 : cat === 'A2' ? COLORS.A2 : COLORS.B, 
                        borderRadius: '3px' 
                      }}></div>
                      <span style={{ fontSize: '0.8125rem', color: '#6C757D', fontWeight: '500' }}>{cat}</span>
                    </div>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={340}>
                <ComposedChart data={distribucionZonas}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F2F5" />
                  <XAxis 
                    dataKey="zona" 
                    stroke="#6C757D" 
                    style={{ fontSize: '0.875rem', fontWeight: '500' }} 
                  />
                  <YAxis stroke="#6C757D" style={{ fontSize: '0.875rem' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '0.875rem', paddingTop: '1rem' }} />
                  <Bar dataKey="A1" fill={COLORS.A1} radius={[8, 8, 0, 0]} />
                  <Bar dataKey="A2" fill={COLORS.A2} radius={[8, 8, 0, 0]} />
                  <Bar dataKey="B" fill={COLORS.B} radius={[8, 8, 0, 0]} />
                  <Line type="monotone" dataKey="total" stroke="#DC3545" strokeWidth={2} dot={{ r: 4 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            {/* Performance Radar Chart */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '2rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              border: '1px solid #F0F2F5'
            }}>
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', fontWeight: '700', color: '#2C3E50' }}>
                  Indicadores de Rendimiento del Proceso
                </h3>
                <p style={{ margin: 0, fontSize: '0.8125rem', color: '#6C757D' }}>
                  Evaluación de calidad y eficiencia del proceso de recategorización
                </p>
              </div>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={performanceData}>
                  <PolarGrid stroke="#E1E8ED" />
                  <PolarAngleAxis 
                    dataKey="categoria" 
                    style={{ fontSize: '0.8125rem', fill: '#6C757D' }}
                  />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} style={{ fontSize: '0.75rem' }} />
                  <Radar 
                    name="Performance" 
                    dataKey="valor" 
                    stroke={COLORS.primary} 
                    fill={COLORS.primary} 
                    fillOpacity={0.6}
                  />
                  <Tooltip content={<CustomTooltip />} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* DETALLE TAB */}
        {activeTab === 'detalle' && (
          <div style={{ animation: 'fadeIn 0.4s ease-in-out' }}>
            {/* Enhanced Filters */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '2rem',
              marginBottom: '2rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              border: '1px solid #F0F2F5'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: '600', color: '#2C3E50' }}>
                  Filtros de Búsqueda
                </h3>
                <button 
                  onClick={() => {
                    setSearchTerm('');
                    setFilterZona('Todas');
                    setFilterEstado('Todos');
                    setFilterPrioridad('Todas');
                  }}
                  style={{
                    padding: '0.5rem 1rem',
                    background: 'transparent',
                    border: '1px solid #E1E8ED',
                    borderRadius: '8px',
                    color: '#6C757D',
                    fontSize: '0.8125rem',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  Limpiar filtros
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ position: 'relative' }}>
                  <Search size={20} style={{
                    position: 'absolute',
                    left: '1.125rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#ADB5BD'
                  }} />
                  <input
                    type="text"
                    placeholder="Buscar por código o nombre de cliente..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.875rem 1.125rem 0.875rem 3.25rem',
                      background: '#F8F9FA',
                      border: '2px solid transparent',
                      borderRadius: '10px',
                      color: '#2C3E50',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      outline: 'none',
                      transition: 'all 0.2s ease'
                    }}
                    onFocus={(e) => {
                      e.target.style.background = 'white';
                      e.target.style.borderColor = COLORS.primary;
                    }}
                    onBlur={(e) => {
                      e.target.style.background = '#F8F9FA';
                      e.target.style.borderColor = 'transparent';
                    }}
                  />
                </div>
                
                <div style={{ position: 'relative' }}>
                  <select
                    value={filterZona}
                    onChange={(e) => setFilterZona(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.875rem 2.75rem 0.875rem 1.125rem',
                      background: '#F8F9FA',
                      border: '2px solid transparent',
                      borderRadius: '10px',
                      color: '#2C3E50',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      cursor: 'pointer',
                      outline: 'none',
                      appearance: 'none'
                    }}
                  >
                    <option value="Todas">Todas las zonas</option>
                    <option value="Norte">Norte</option>
                    <option value="Sur">Sur</option>
                    <option value="Este">Este</option>
                    <option value="Oeste">Oeste</option>
                    <option value="Centro">Centro</option>
                  </select>
                  <ChevronDown size={18} style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#ADB5BD',
                    pointerEvents: 'none'
                  }} />
                </div>

                <div style={{ position: 'relative' }}>
                  <select
                    value={filterEstado}
                    onChange={(e) => setFilterEstado(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.875rem 2.75rem 0.875rem 1.125rem',
                      background: '#F8F9FA',
                      border: '2px solid transparent',
                      borderRadius: '10px',
                      color: '#2C3E50',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      cursor: 'pointer',
                      outline: 'none',
                      appearance: 'none'
                    }}
                  >
                    <option value="Todos">Todos los estados</option>
                    <option value="Aprobado">Aprobado</option>
                    <option value="Pendiente">Pendiente</option>
                    <option value="Sin cambio">Sin cambio</option>
                  </select>
                  <ChevronDown size={18} style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#ADB5BD',
                    pointerEvents: 'none'
                  }} />
                </div>

                <div style={{ position: 'relative' }}>
                  <select
                    value={filterPrioridad}
                    onChange={(e) => setFilterPrioridad(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.875rem 2.75rem 0.875rem 1.125rem',
                      background: '#F8F9FA',
                      border: '2px solid transparent',
                      borderRadius: '10px',
                      color: '#2C3E50',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      cursor: 'pointer',
                      outline: 'none',
                      appearance: 'none'
                    }}
                  >
                    <option value="Todas">Todas las prioridades</option>
                    <option value="Alta">Alta</option>
                    <option value="Media">Media</option>
                    <option value="Baja">Baja</option>
                  </select>
                  <ChevronDown size={18} style={{
                    position: 'absolute',
                    right: '1rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#ADB5BD',
                    pointerEvents: 'none'
                  }} />
                </div>
              </div>

              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '1rem',
                background: 'rgba(0, 102, 204, 0.05)',
                borderRadius: '8px'
              }}>
                <div style={{ fontSize: '0.875rem', color: '#6C757D' }}>
                  Mostrando <strong style={{ color: COLORS.primary }}>{filteredClientes.length}</strong> de <strong>{detalleClientes.length}</strong> registros
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={() => setViewMode('tabla')}
                    style={{
                      padding: '0.5rem 1rem',
                      background: viewMode === 'tabla' ? COLORS.primary : 'white',
                      border: '1px solid #E1E8ED',
                      borderRadius: '6px',
                      color: viewMode === 'tabla' ? 'white' : '#6C757D',
                      fontSize: '0.8125rem',
                      fontWeight: '500',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.375rem'
                    }}
                  >
                    <FileText size={14} />
                    Tabla
                  </button>
                  <button
                    onClick={() => setViewMode('tarjetas')}
                    style={{
                      padding: '0.5rem 1rem',
                      background: viewMode === 'tarjetas' ? COLORS.primary : 'white',
                      border: '1px solid #E1E8ED',
                      borderRadius: '6px',
                      color: viewMode === 'tarjetas' ? 'white' : '#6C757D',
                      fontSize: '0.8125rem',
                      fontWeight: '500',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.375rem'
                    }}
                  >
                    <LayoutGrid size={14} />
                    Tarjetas
                  </button>
                </div>
              </div>
            </div>

            {/* Vista de Tabla Mejorada */}
            {viewMode === 'tabla' && (
              <div style={{
                background: 'white',
                borderRadius: '16px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                border: '1px solid #F0F2F5',
                overflow: 'hidden'
              }}>
                <div style={{
                  padding: '1.75rem 2rem',
                  borderBottom: '1px solid #F0F2F5',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'linear-gradient(to right, #F8F9FA 0%, white 100%)'
                }}>
                  <h3 style={{ margin: 0, fontSize: '1.125rem', fontWeight: '700', color: '#2C3E50' }}>
                    Detalle Completo de Clientes
                  </h3>
                  <button style={{
                    padding: '0.75rem 1.25rem',
                    background: COLORS.gradient1,
                    border: 'none',
                    borderRadius: '8px',
                    color: 'white',
                    fontSize: '0.8125rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    boxShadow: '0 2px 8px rgba(0, 102, 204, 0.25)'
                  }}>
                    <Download size={16} />
                    Exportar Excel
                  </button>
                </div>

                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ background: '#F8F9FA' }}>
                        {[
                          'Código',
                          'Cliente',
                          'Zona',
                          'Cat. Ant.',
                          'Cat. Nueva',
                          'Consumo Actual',
                          'Variación %',
                          'Justificación',
                          'Prioridad',
                          'Estado',
                          'Acciones'
                        ].map((header, idx) => (
                          <th
                            key={idx}
                            style={{
                              padding: '1.125rem 1rem',
                              textAlign: 'left',
                              fontSize: '0.75rem',
                              fontWeight: '700',
                              color: '#6C757D',
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px',
                              borderBottom: '2px solid #E1E8ED',
                              whiteSpace: 'nowrap'
                            }}
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredClientes.map((cliente, idx) => (
                        <tr
                          key={idx}
                          style={{
                            borderBottom: '1px solid #F0F2F5',
                            transition: 'all 0.2s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = '#F8FAFB';
                            e.currentTarget.style.transform = 'scale(1.005)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.transform = 'scale(1)';
                          }}
                        >
                          <td style={{ 
                            padding: '1.125rem 1rem', 
                            fontSize: '0.8125rem', 
                            fontWeight: '700', 
                            color: COLORS.primary,
                            fontFamily: 'monospace'
                          }}>
                            {cliente.id}
                          </td>
                          <td style={{ 
                            padding: '1.125rem 1rem', 
                            fontSize: '0.8125rem', 
                            fontWeight: '600', 
                            color: '#2C3E50',
                            maxWidth: '200px',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                          }}>
                            {cliente.nombre}
                          </td>
                          <td style={{ padding: '1.125rem 1rem' }}>
                            <div style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.375rem',
                              padding: '0.375rem 0.75rem',
                              background: 'rgba(0, 102, 204, 0.08)',
                              borderRadius: '6px',
                              fontSize: '0.75rem',
                              fontWeight: '600',
                              color: COLORS.primary
                            }}>
                              <MapPin size={12} />
                              {cliente.zona}
                            </div>
                          </td>
                          <td style={{ padding: '1.125rem 1rem' }}>
                            <span style={{
                              padding: '0.5rem 0.875rem',
                              background: '#E9ECEF',
                              borderRadius: '6px',
                              fontSize: '0.75rem',
                              fontWeight: '700',
                              color: '#495057',
                              fontFamily: 'monospace'
                            }}>
                              {cliente.catAnterior}
                            </span>
                          </td>
                          <td style={{ padding: '1.125rem 1rem' }}>
                            <span style={{
                              padding: '0.5rem 0.875rem',
                              background: cliente.catNueva !== cliente.catAnterior 
                                ? 'rgba(0, 102, 204, 0.12)' 
                                : '#E9ECEF',
                              borderRadius: '6px',
                              fontSize: '0.75rem',
                              fontWeight: '700',
                              color: cliente.catNueva !== cliente.catAnterior 
                                ? COLORS.primary 
                                : '#495057',
                              fontFamily: 'monospace',
                              boxShadow: cliente.catNueva !== cliente.catAnterior 
                                ? '0 2px 4px rgba(0, 102, 204, 0.15)' 
                                : 'none'
                            }}>
                              {cliente.catNueva}
                            </span>
                          </td>
                          <td style={{ 
                            padding: '1.125rem 1rem', 
                            fontSize: '0.875rem', 
                            fontWeight: '700', 
                            color: '#2C3E50',
                            fontFamily: 'monospace'
                          }}>
                            {cliente.consumo.toLocaleString()} m³
                          </td>
                          <td style={{ padding: '1.125rem 1rem' }}>
                            <div style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.25rem',
                              padding: '0.375rem 0.75rem',
                              background: cliente.variacion > 0 
                                ? 'rgba(40, 167, 69, 0.1)' 
                                : 'rgba(220, 53, 69, 0.1)',
                              borderRadius: '6px',
                              fontSize: '0.75rem',
                              fontWeight: '700',
                              color: cliente.variacion > 0 ? COLORS.success : COLORS.danger
                            }}>
                              {cliente.variacion > 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                              {Math.abs(cliente.variacion).toFixed(1)}%
                            </div>
                          </td>
                          <td style={{ 
                            padding: '1.125rem 1rem', 
                            fontSize: '0.8125rem', 
                            color: '#6C757D',
                            maxWidth: '280px'
                          }}>
                            {cliente.justificacion}
                          </td>
                          <td style={{ padding: '1.125rem 1rem' }}>
                            <span style={{
                              padding: '0.375rem 0.75rem',
                              background: cliente.prioridad === 'Alta'
                                ? 'rgba(220, 53, 69, 0.1)'
                                : cliente.prioridad === 'Media'
                                ? 'rgba(255, 165, 0, 0.1)'
                                : 'rgba(108, 117, 125, 0.1)',
                              color: cliente.prioridad === 'Alta'
                                ? COLORS.danger
                                : cliente.prioridad === 'Media'
                                ? COLORS.warning
                                : '#6C757D',
                              borderRadius: '6px',
                              fontSize: '0.6875rem',
                              fontWeight: '700',
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px'
                            }}>
                              {cliente.prioridad}
                            </span>
                          </td>
                          <td style={{ padding: '1.125rem 1rem' }}>
                            <div style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.375rem',
                              padding: '0.5rem 1rem',
                              background: cliente.estado === 'Aprobado' 
                                ? 'rgba(40, 167, 69, 0.12)' 
                                : cliente.estado === 'Pendiente'
                                ? 'rgba(255, 165, 0, 0.12)'
                                : 'rgba(108, 117, 125, 0.12)',
                              color: cliente.estado === 'Aprobado' 
                                ? COLORS.success
                                : cliente.estado === 'Pendiente'
                                ? COLORS.warning
                                : '#6C757D',
                              borderRadius: '8px',
                              fontSize: '0.75rem',
                              fontWeight: '700'
                            }}>
                              {cliente.estado === 'Aprobado' && <CheckCircle size={14} />}
                              {cliente.estado === 'Pendiente' && <Clock size={14} />}
                              {cliente.estado === 'Sin cambio' && <XCircle size={14} />}
                              {cliente.estado}
                            </div>
                          </td>
                          <td style={{ padding: '1.125rem 1rem' }}>
                            <button style={{
                              padding: '0.5rem',
                              background: 'transparent',
                              border: '1px solid #E1E8ED',
                              borderRadius: '6px',
                              color: '#6C757D',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              transition: 'all 0.2s ease'
                            }}>
                              <Eye size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Vista de Tarjetas */}
            {viewMode === 'tarjetas' && (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
                gap: '1.5rem'
              }}>
                {filteredClientes.map((cliente, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: 'white',
                      borderRadius: '16px',
                      padding: '1.75rem',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                      border: '1px solid #F0F2F5',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      position: 'relative',
                      overflow: 'hidden'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
                    }}
                  >
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      width: '100px',
                      height: '100px',
                      background: cliente.estado === 'Aprobado'
                        ? 'rgba(40, 167, 69, 0.08)'
                        : cliente.estado === 'Pendiente'
                        ? 'rgba(255, 165, 0, 0.08)'
                        : 'rgba(108, 117, 125, 0.08)',
                      borderRadius: '0 16px 0 100%'
                    }}></div>

                    <div style={{ position: 'relative', zIndex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <div>
                          <div style={{ 
                            fontSize: '0.75rem', 
                            fontWeight: '700', 
                            color: COLORS.primary,
                            fontFamily: 'monospace',
                            marginBottom: '0.375rem'
                          }}>
                            {cliente.id}
                          </div>
                          <div style={{ fontSize: '1.125rem', fontWeight: '700', color: '#2C3E50', lineHeight: '1.3' }}>
                            {cliente.nombre}
                          </div>
                        </div>
                        <div style={{
                          padding: '0.5rem 0.875rem',
                          background: cliente.prioridad === 'Alta'
                            ? 'rgba(220, 53, 69, 0.12)'
                            : cliente.prioridad === 'Media'
                            ? 'rgba(255, 165, 0, 0.12)'
                            : 'rgba(108, 117, 125, 0.12)',
                          color: cliente.prioridad === 'Alta'
                            ? COLORS.danger
                            : cliente.prioridad === 'Media'
                            ? COLORS.warning
                            : '#6C757D',
                          borderRadius: '6px',
                          fontSize: '0.6875rem',
                          fontWeight: '700',
                          textTransform: 'uppercase'
                        }}>
                          {cliente.prioridad}
                        </div>
                      </div>

                      <div style={{ 
                        display: 'grid', 
                        gridTemplateColumns: '1fr 1fr', 
                        gap: '1rem',
                        marginBottom: '1.25rem',
                        padding: '1rem',
                        background: '#F8F9FA',
                        borderRadius: '10px'
                      }}>
                        <div>
                          <div style={{ fontSize: '0.6875rem', color: '#6C757D', marginBottom: '0.375rem', fontWeight: '600', textTransform: 'uppercase' }}>
                            Zona
                          </div>
                          <div style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '0.375rem',
                            fontSize: '0.875rem',
                            fontWeight: '600',
                            color: '#2C3E50'
                          }}>
                            <MapPin size={14} style={{ color: COLORS.primary }} />
                            {cliente.zona}
                          </div>
                        </div>
                        <div>
                          <div style={{ fontSize: '0.6875rem', color: '#6C757D', marginBottom: '0.375rem', fontWeight: '600', textTransform: 'uppercase' }}>
                            Consumo
                          </div>
                          <div style={{ fontSize: '0.875rem', fontWeight: '700', color: '#2C3E50', fontFamily: 'monospace' }}>
                            {cliente.consumo.toLocaleString()} m³
                          </div>
                        </div>
                        <div>
                          <div style={{ fontSize: '0.6875rem', color: '#6C757D', marginBottom: '0.375rem', fontWeight: '600', textTransform: 'uppercase' }}>
                            Cat. Anterior
                          </div>
                          <div style={{ 
                            padding: '0.375rem 0.75rem',
                            background: 'white',
                            borderRadius: '6px',
                            fontSize: '0.75rem',
                            fontWeight: '700',
                            color: '#495057',
                            display: 'inline-block',
                            fontFamily: 'monospace'
                          }}>
                            {cliente.catAnterior}
                          </div>
                        </div>
                        <div>
                          <div style={{ fontSize: '0.6875rem', color: '#6C757D', marginBottom: '0.375rem', fontWeight: '600', textTransform: 'uppercase' }}>
                            Cat. Nueva
                          </div>
                          <div style={{ 
                            padding: '0.375rem 0.75rem',
                            background: cliente.catNueva !== cliente.catAnterior ? COLORS.primary : 'white',
                            borderRadius: '6px',
                            fontSize: '0.75rem',
                            fontWeight: '700',
                            color: cliente.catNueva !== cliente.catAnterior ? 'white' : '#495057',
                            display: 'inline-block',
                            fontFamily: 'monospace'
                          }}>
                            {cliente.catNueva}
                          </div>
                        </div>
                      </div>

                      <div style={{ marginBottom: '1.25rem' }}>
                        <div style={{ 
                          fontSize: '0.6875rem', 
                          color: '#6C757D', 
                          marginBottom: '0.5rem',
                          fontWeight: '600',
                          textTransform: 'uppercase'
                        }}>
                          Justificación
                        </div>
                        <div style={{ 
                          fontSize: '0.8125rem', 
                          color: '#495057', 
                          lineHeight: '1.5',
                          padding: '0.75rem',
                          background: '#F8F9FA',
                          borderRadius: '8px',
                          borderLeft: `3px solid ${COLORS.primary}`
                        }}>
                          {cliente.justificacion}
                        </div>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          padding: '0.625rem 1rem',
                          background: cliente.estado === 'Aprobado' 
                            ? 'rgba(40, 167, 69, 0.12)' 
                            : cliente.estado === 'Pendiente'
                            ? 'rgba(255, 165, 0, 0.12)'
                            : 'rgba(108, 117, 125, 0.12)',
                          color: cliente.estado === 'Aprobado' 
                            ? COLORS.success
                            : cliente.estado === 'Pendiente'
                            ? COLORS.warning
                            : '#6C757D',
                          borderRadius: '8px',
                          fontSize: '0.8125rem',
                          fontWeight: '700'
                        }}>
                          {cliente.estado === 'Aprobado' && <CheckCircle size={16} />}
                          {cliente.estado === 'Pendiente' && <Clock size={16} />}
                          {cliente.estado === 'Sin cambio' && <XCircle size={16} />}
                          {cliente.estado}
                        </div>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.375rem',
                          fontSize: '0.75rem',
                          fontWeight: '700',
                          color: cliente.variacion > 0 ? COLORS.success : COLORS.danger
                        }}>
                          {cliente.variacion > 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                          {Math.abs(cliente.variacion).toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* EVOLUCIÓN TAB */}
        {activeTab === 'evolucion' && (
          <div style={{ animation: 'fadeIn 0.4s ease-in-out' }}>
            {/* Selector de Período */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '1.5rem 2rem',
              marginBottom: '2rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              border: '1px solid #F0F2F5',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.125rem', fontWeight: '700', color: '#2C3E50' }}>
                  Análisis de Evolución Temporal
                </h3>
                <p style={{ margin: 0, fontSize: '0.8125rem', color: '#6C757D' }}>
                  Seguimiento histórico y proyecciones de recategorización
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {['3m', '6m', '12m'].map(period => (
                  <button
                    key={period}
                    onClick={() => setSelectedPeriod(period)}
                    style={{
                      padding: '0.625rem 1.25rem',
                      background: selectedPeriod === period ? COLORS.gradient1 : 'white',
                      border: '1px solid #E1E8ED',
                      borderRadius: '8px',
                      color: selectedPeriod === period ? 'white' : '#6C757D',
                      fontSize: '0.8125rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {period === '3m' ? '3 meses' : period === '6m' ? '6 meses' : '12 meses'}
                  </button>
                ))}
              </div>
            </div>

            {/* Gráfico Principal */}
            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '2rem',
              marginBottom: '2rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              border: '1px solid #F0F2F5'
            }}>
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', fontWeight: '700', color: '#2C3E50' }}>
                  Evolución Mensual por Categoría
                </h3>
                <p style={{ margin: 0, fontSize: '0.8125rem', color: '#6C757D' }}>
                  Tendencia histórica de clientes por categoría - Período Agosto 2025 a Enero 2026
                </p>
              </div>
              <ResponsiveContainer width="100%" height={420}>
                <AreaChart data={evolucionData}>
                  <defs>
                    <linearGradient id="colorA1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.A1} stopOpacity={0.4}/>
                      <stop offset="95%" stopColor={COLORS.A1} stopOpacity={0.05}/>
                    </linearGradient>
                    <linearGradient id="colorA2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.A2} stopOpacity={0.4}/>
                      <stop offset="95%" stopColor={COLORS.A2} stopOpacity={0.05}/>
                    </linearGradient>
                    <linearGradient id="colorB" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={COLORS.B} stopOpacity={0.4}/>
                      <stop offset="95%" stopColor={COLORS.B} stopOpacity={0.05}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F2F5" />
                  <XAxis 
                    dataKey="mes" 
                    stroke="#6C757D"
                    style={{ fontSize: '0.875rem', fontWeight: '500' }}
                  />
                  <YAxis stroke="#6C757D" style={{ fontSize: '0.875rem' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend 
                    wrapperStyle={{ fontSize: '0.875rem', paddingTop: '1.5rem', fontWeight: '600' }} 
                    iconType="circle"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="A1" 
                    stroke={COLORS.A1}
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorA1)"
                    name="Categoría A1"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="A2" 
                    stroke={COLORS.A2}
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorA2)"
                    name="Categoría A2"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="B" 
                    stroke={COLORS.B}
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorB)"
                    name="Categoría B"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Tarjetas de Análisis Mejoradas */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              {[
                {
                  categoria: 'Categoría A1',
                  subtitulo: 'Industrial / Alto Consumo',
                  valorInicial: 3180,
                  valorFinal: 3450,
                  cambio: '+270',
                  porcentaje: '+8.5%',
                  tendencia: 'up',
                  descripcion: 'Crecimiento sostenido impulsado por nuevos clientes industriales y comerciales de alto consumo. Tendencia positiva esperada.',
                  color: COLORS.A1,
                  bgGradient: 'linear-gradient(135deg, rgba(0, 102, 204, 0.1) 0%, rgba(0, 163, 224, 0.05) 100%)',
                  proyeccion: '+12% estimado para Q2'
                },
                {
                  categoria: 'Categoría A2',
                  subtitulo: 'Comercial / Consumo Medio',
                  valorInicial: 2870,
                  valorFinal: 2797,
                  cambio: '-73',
                  porcentaje: '-2.5%',
                  tendencia: 'down',
                  descripcion: 'Disminución moderada debido a migraciones hacia A1 por incremento de consumo y hacia B por reducción de actividad.',
                  color: COLORS.A2,
                  bgGradient: 'linear-gradient(135deg, rgba(0, 163, 224, 0.1) 0%, rgba(40, 167, 69, 0.05) 100%)',
                  proyeccion: 'Estabilización esperada'
                },
                {
                  categoria: 'Categoría B',
                  subtitulo: 'Residencial / Bajo Consumo',
                  valorInicial: 2497,
                  valorFinal: 2300,
                  cambio: '-197',
                  porcentaje: '-7.9%',
                  tendencia: 'down',
                  descripcion: 'Reducción significativa por recategorización hacia A2 de clientes con cambio de uso y ampliación de actividades comerciales.',
                  color: COLORS.B,
                  bgGradient: 'linear-gradient(135deg, rgba(108, 117, 125, 0.1) 0%, rgba(108, 117, 125, 0.05) 100%)',
                  proyeccion: '-5% proyectado'
                }
              ].map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    background: 'white',
                    borderRadius: '16px',
                    padding: '2rem',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                    border: '1px solid #F0F2F5',
                    borderTop: `4px solid ${item.color}`,
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '120px',
                    height: '120px',
                    background: item.bgGradient,
                    borderRadius: '0 16px 0 100%'
                  }}></div>

                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ marginBottom: '1.25rem' }}>
                      <h4 style={{
                        margin: '0 0 0.25rem 0',
                        fontSize: '1.125rem',
                        fontWeight: '700',
                        color: item.color
                      }}>
                        {item.categoria}
                      </h4>
                      <p style={{ margin: 0, fontSize: '0.75rem', color: '#6C757D', fontWeight: '500' }}>
                        {item.subtitulo}
                      </p>
                    </div>
                    
                    <div style={{ marginBottom: '1.25rem' }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#2C3E50', letterSpacing: '-1px' }}>
                          {item.valorFinal.toLocaleString()}
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#ADB5BD', fontWeight: '500' }}>
                          clientes
                        </div>
                      </div>
                      <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.5rem 1rem',
                        background: item.tendencia === 'up' ? 'rgba(40, 167, 69, 0.12)' : 'rgba(220, 53, 69, 0.12)',
                        borderRadius: '8px',
                        fontSize: '0.875rem',
                        fontWeight: '700',
                        color: item.tendencia === 'up' ? COLORS.success : COLORS.danger
                      }}>
                        {item.tendencia === 'up' ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
                        <span>{item.cambio} clientes</span>
                        <span style={{
                          padding: '0.25rem 0.625rem',
                          background: item.tendencia === 'up' ? 'rgba(40, 167, 69, 0.15)' : 'rgba(220, 53, 69, 0.15)',
                          borderRadius: '4px',
                          fontSize: '0.75rem'
                        }}>
                          {item.porcentaje}
                        </span>
                      </div>
                    </div>

                    <p style={{
                      margin: '0 0 1rem 0',
                      fontSize: '0.8125rem',
                      color: '#6C757D',
                      lineHeight: '1.6'
                    }}>
                      {item.descripcion}
                    </p>

                    <div style={{
                      padding: '0.75rem 1rem',
                      background: item.bgGradient,
                      borderRadius: '8px',
                      borderLeft: `3px solid ${item.color}`
                    }}>
                      <div style={{ fontSize: '0.6875rem', color: '#6C757D', marginBottom: '0.25rem', fontWeight: '600', textTransform: 'uppercase' }}>
                        Proyección
                      </div>
                      <div style={{ fontSize: '0.875rem', fontWeight: '700', color: item.color }}>
                        {item.proyeccion}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* CSS Animation */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default RecategorizacionDashboard;