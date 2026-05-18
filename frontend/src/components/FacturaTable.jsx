import React, { useState, useEffect } from 'react';
import { facturaService } from '../../../src/services/facturaService';
import { 
  FileText, 
  Search, 
  Trash2, 
  Eye,
  Filter,
  MoreVertical,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const FacturaTable = () => {
  const [facturas, setFacturas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadFacturas();
  }, []);

  const loadFacturas = async () => {
    try {
      const { data } = await facturaService.getFacturas();
      setFacturas(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteFactura = async (id) => {
    if (window.confirm('¿Eliminar esta factura?')) {
      try {
        await facturaService.delete(id);
        setFacturas(facturas.filter(f => f.id !== id));
      } catch (err) {
        alert('Error al eliminar');
      }
    }
  };

  const filteredFacturas = facturas.filter(f => 
    f.proveedor?.toLowerCase().includes(search.toLowerCase()) ||
    f.numeroFactura?.toLowerCase().includes(search.toLowerCase()) ||
    f.cedula?.includes(search)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Buscar por proveedor, factura o cédula..." 
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
          <Filter size={20} /> Filtros
        </button>
      </div>

      <div className="glass rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 font-bold text-sm text-slate-500 uppercase tracking-wider">Factura</th>
                <th className="px-6 py-4 font-bold text-sm text-slate-500 uppercase tracking-wider">Proveedor</th>
                <th className="px-6 py-4 font-bold text-sm text-slate-500 uppercase tracking-wider">Fecha</th>
                <th className="px-6 py-4 font-bold text-sm text-slate-500 uppercase tracking-wider text-right">Monto</th>
                <th className="px-6 py-4 font-bold text-sm text-slate-500 uppercase tracking-wider text-center">Estado</th>
                <th className="px-6 py-4 font-bold text-sm text-slate-500 uppercase tracking-wider text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {loading ? (
                <tr><td colSpan="6" className="p-10 text-center text-slate-500">Cargando facturas...</td></tr>
              ) : filteredFacturas.length === 0 ? (
                <tr><td colSpan="6" className="p-10 text-center text-slate-500">No se encontraron facturas.</td></tr>
              ) : (
                filteredFacturas.map((factura) => (
                  <tr key={factura.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-all group">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold">#{factura.numeroFactura}</span>
                        <span className="text-xs text-slate-500">{factura.archivoOriginal}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-medium">{factura.proveedor}</span>
                        <span className="text-xs text-slate-400">{factura.cedula}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {new Date(factura.fecha).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-blue-600 dark:text-blue-400">
                      ₡{parseFloat(factura.montoCRC).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <StatusBadge status={factura.estado} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-500 rounded-lg transition-all" title="Ver Detalles">
                          <Eye size={18} />
                        </button>
                        <button 
                          onClick={() => deleteFactura(factura.id)}
                          className="p-2 hover:bg-rose-100 dark:hover:bg-rose-900/30 text-rose-500 rounded-lg transition-all" 
                          title="Eliminar"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination placeholder */}
        <div className="p-4 bg-slate-50 dark:bg-slate-900/30 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-sm text-slate-500">
          <span>Mostrando {filteredFacturas.length} de {facturas.length} facturas</span>
          <div className="flex gap-2">
            <button className="p-2 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-white dark:hover:bg-slate-800 disabled:opacity-50" disabled>
              <ChevronLeft size={20} />
            </button>
            <button className="p-2 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-white dark:hover:bg-slate-800 disabled:opacity-50" disabled>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatusBadge = ({ status }) => {
  const styles = {
    'APROBADA': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
    'REVISAR': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800',
    'ERROR': 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400 border-rose-200 dark:border-rose-800',
    'PENDIENTE': 'bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-400 border-slate-200 dark:border-slate-800'
  };
  
  return (
    <span className={`px-3 py-1 text-xs font-bold rounded-full border ${styles[status] || styles['PENDIENTE']}`}>
      {status}
    </span>
  );
};

export default FacturaTable;
