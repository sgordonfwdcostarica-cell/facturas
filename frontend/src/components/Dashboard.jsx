import React, { useState, useEffect } from 'react';
import { facturaService, reportService } from '../services/api';
import { 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  CircleDollarSign,
  Download,
  FileSearch,
  FileText
} from 'lucide-react';


const Dashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    aprobadas: 0,
    revisar: 0,
    error: 0,
    montoTotal: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const { data } = await facturaService.getFacturas();
      const s = data.reduce((acc, f) => {
        acc.total++;
        if (f.estado === 'APROBADA') acc.aprobadas++;
        if (f.estado === 'REVISAR') acc.revisar++;
        if (f.estado === 'ERROR') acc.error++;
        acc.montoTotal += parseFloat(f.montoCRC || 0);
        return acc;
      }, { total: 0, aprobadas: 0, revisar: 0, error: 0, montoTotal: 0 });
      setStats(s);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const downloadExcel = async () => {
    try {
      const { data } = await reportService.downloadExcel();
      const url = window.URL.createObjectURL(new Blob([data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'Reporte_Facturas.xlsx');
      document.body.appendChild(link);
      link.click();
    } catch (err) {
      alert('Error descargando Excel');
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={<CircleDollarSign className="text-emerald-500" />} 
          label="Monto Total" 
          value={`₡${stats.montoTotal.toLocaleString()}`} 
          color="emerald" 
        />
        <StatCard 
          icon={<CheckCircle2 className="text-blue-500" />} 
          label="Aprobadas" 
          value={stats.aprobadas} 
          color="blue" 
        />
        <StatCard 
          icon={<Clock className="text-amber-500" />} 
          label="Por Revisar" 
          value={stats.revisar} 
          color="amber" 
        />
        <StatCard 
          icon={<AlertCircle className="text-rose-500" />} 
          label="Errores" 
          value={stats.error} 
          color="rose" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold">Resumen de Procesamiento</h3>
            <button 
              onClick={downloadExcel}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl transition-all"
            >
              <Download size={18} /> Exportar Excel
            </button>
          </div>
          
          <div className="flex items-center justify-center h-48 border-2 border-dashed border-slate-300 dark:border-slate-800 rounded-xl">
             <div className="text-center">
               <FileSearch size={40} className="mx-auto mb-2 text-slate-400" />
               <p className="text-slate-500">Gráfico de tendencias (Próximamente)</p>
             </div>
          </div>
        </div>

        <div className="glass p-6 rounded-2xl flex flex-col justify-center items-center text-center space-y-4">
          <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-500">
            <FileText size={40} />
          </div>
          <h3 className="text-xl font-bold">¿Listo para procesar?</h3>
          <p className="text-slate-500 text-sm">
            Toma segundos extraer todos los datos de tus facturas usando Claude 3 AI.
          </p>
          <a 
            href="/upload" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all"
          >
            Comenzar Ahora
          </a>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }) => (
  <div className="glass p-6 rounded-2xl hover:scale-[1.02] transition-all">
    <div className="flex items-center gap-4 mb-2">
      <div className={`p-2 rounded-lg bg-${color}-500/10`}>
        {icon}
      </div>
      <span className="text-slate-500 font-medium">{label}</span>
    </div>
    <div className="text-3xl font-bold">{value}</div>
  </div>
);



export default Dashboard;
