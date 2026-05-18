import React, { useState } from 'react';
import { 
  Upload as UploadIcon, 
  File, 
  X, 
  CheckCircle2, 
  Loader2,
  RefreshCcw,
  Zap
} from 'lucide-react';
import { facturaService } from '../services/api';

const UploadSection = () => {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [results, setResults] = useState(null);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(prev => [...prev, ...selectedFiles]);
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0) return;
    setUploading(true);
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));

    try {
      await facturaService.upload(formData);
      alert('Archivos subidos a la carpeta local. Ahora puedes procesarlos.');
      setFiles([]);
    } catch (err) {
      alert('Error al subir archivos');
    } finally {
      setUploading(false);
    }
  };

  const handleProcessFolder = async () => {
    setProcessing(true);
    try {
      const { data } = await facturaService.processFolder();
      setResults(data);
    } catch (err) {
      alert('Error en el proceso automático');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="glass p-8 rounded-3xl text-center space-y-6">
        <div className="w-20 h-20 bg-blue-600/10 rounded-full flex items-center justify-center text-blue-600 mx-auto">
          <UploadIcon size={40} />
        </div>
        
        <div>
          <h2 className="text-2xl font-bold">Subida de Documentos</h2>
          <p className="text-slate-500">Arrastra tus archivos PDF o selecciónalos para subirlos al sistema.</p>
        </div>

        <input 
          type="file" 
          multiple 
          accept=".pdf" 
          className="hidden" 
          id="file-upload" 
          onChange={handleFileChange}
        />
        <label 
          htmlFor="file-upload"
          className="inline-block px-10 py-4 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 rounded-2xl cursor-pointer font-bold transition-all"
        >
          Seleccionar Archivos
        </label>

        {files.length > 0 && (
          <div className="mt-8 space-y-2">
            {files.map((file, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <File className="text-blue-500" size={20} />
                  <span className="text-sm font-medium">{file.name}</span>
                </div>
                <button onClick={() => removeFile(i)} className="text-slate-400 hover:text-rose-500">
                  <X size={18} />
                </button>
              </div>
            ))}
            
            <button 
              onClick={handleUpload}
              disabled={uploading}
              className="w-full mt-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all"
            >
              {uploading ? <Loader2 className="animate-spin" /> : <UploadIcon size={20} />}
              {uploading ? 'Subiendo...' : 'Subir Archivos'}
            </button>
          </div>
        )}
      </div>

      <div className="glass p-8 rounded-3xl border-2 border-blue-500/20 bg-blue-500/[0.02]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Zap className="text-amber-500 fill-amber-500" size={24} /> Automatización Total
            </h3>
            <p className="text-slate-500">Procesa todos los archivos pendientes en la carpeta 'uploads' usando Claude AI.</p>
          </div>
          
          <button 
            onClick={handleProcessFolder}
            disabled={processing}
            className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:shadow-lg hover:shadow-amber-500/30 text-white font-bold rounded-2xl flex items-center gap-2 transition-all disabled:opacity-50"
          >
            {processing ? <RefreshCcw className="animate-spin" /> : <RefreshCcw size={20} />}
            {processing ? 'Procesando...' : 'Iniciar Proceso Masivo'}
          </button>
        </div>

        {results && (
          <div className="mt-8 p-6 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 animate-fade-in">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <CheckCircle2 className="text-emerald-500" /> Resultados del Proceso
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-white dark:bg-slate-800 rounded-xl">
                <div className="text-2xl font-bold">{results.total}</div>
                <div className="text-xs text-slate-500 uppercase">Total</div>
              </div>
              <div className="p-4 bg-white dark:bg-slate-800 rounded-xl">
                <div className="text-2xl font-bold text-emerald-500">{results.procesados}</div>
                <div className="text-xs text-slate-500 uppercase">Éxito</div>
              </div>
              <div className="p-4 bg-white dark:bg-slate-800 rounded-xl">
                <div className="text-2xl font-bold text-rose-500">{results.fallidos}</div>
                <div className="text-xs text-slate-500 uppercase">Fallo</div>
              </div>
            </div>
            
            <details className="mt-4">
              <summary className="cursor-pointer text-sm font-medium text-blue-500 hover:underline">Ver detalles por archivo</summary>
              <ul className="mt-2 space-y-1 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                {results.detalles.map((d, i) => (
                  <li key={i} className="text-xs flex justify-between p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded">
                    <span>{d.archivo}</span>
                    <span className={d.success ? 'text-emerald-500' : 'text-rose-500'}>
                      {d.success ? 'OK' : 'Error'}
                    </span>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        )}
      </div>
    </div>
  );
};

export default UploadSection;
