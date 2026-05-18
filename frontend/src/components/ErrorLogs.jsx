import React, { useState, useEffect } from 'react';
import { AlertTriangle, Clock, FileWarning, RefreshCw } from 'lucide-react';

const ErrorLogs = () => {
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadErrors();
  }, []);

  const loadErrors = async () => {
    setLoading(true);
    try {
      const { data } = await facturaService.getErrors();
      setErrors(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <AlertTriangle className="text-rose-500" /> Logs de Procesamiento
        </h3>
        <button
          onClick={loadErrors}
          className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-slate-500"
        >
          <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="glass p-12 text-center text-slate-500 rounded-3xl">Cargando logs de error...</div>
        ) : errors.length === 0 ? (
          <div className="glass p-12 text-center text-slate-500 rounded-3xl">No hay errores registrados. ¡Todo funciona bien!</div>
        ) : (
          errors.map((error, i) => (
            <div key={i} className="glass p-6 rounded-2xl border-l-4 border-l-rose-500 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:bg-rose-500/[0.02] transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-rose-500/10 rounded-xl text-rose-500">
                  <FileWarning size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">{error.archivo}</h4>
                  <p className="text-slate-500 text-sm mt-1">{error.motivo}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Clock size={16} />
                <span>{new Date(error.fecha).toLocaleString()}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ErrorLogs;
