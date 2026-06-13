import React, { useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { X, Download, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';

const QrModal = ({ isOpen, onClose, urlValue, shortCode }) => {
  const canvasRef = useRef(null);
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    if (isOpen && canvasRef.current && urlValue) {
      QRCode.toCanvas(
        canvasRef.current,
        urlValue,
        {
          width: 256,
          margin: 2,
          color: {
            dark: '#0f172a',  // slate 900
            light: '#ffffff', // white
          },
        },
        (error) => {
          if (error) {
            console.error('Failed to generate QR code canvas', error);
            toast.error('Could not render QR code');
          }
        }
      );
    }
  }, [isOpen, urlValue]);

  const handleDownload = () => {
    if (!canvasRef.current) return;
    
    const image = canvasRef.current.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = image;
    link.download = `qr-${shortCode}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('QR Code downloaded successfully!');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(urlValue);
    setCopied(true);
    toast.success('Short URL copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm cursor-pointer"
        onClick={onClose}
      />
      
      {/* Modal Dialog */}
      <div className="relative w-full max-w-sm glass-card border-slate-700/60 p-6 z-10 animate-float">
        {/* Top Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-white">QR Code</h3>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* QR Code Canvas Frame */}
        <div className="flex justify-center bg-white p-4 rounded-2xl shadow-inner mb-6">
          <canvas ref={canvasRef} className="max-w-full h-auto" />
        </div>

        {/* Text Details */}
        <div className="text-center mb-6">
          <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Short link slug</p>
          <p className="text-sm font-bold text-slate-200 mt-1 truncate">/{shortCode}</p>
        </div>

        {/* Actions Button Grid */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleCopyLink}
            className="py-2.5 px-4 rounded-xl border border-slate-850 hover:bg-slate-900 text-slate-300 hover:text-white flex items-center justify-center space-x-2 text-sm transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          
          <button
            onClick={handleDownload}
            className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 text-white flex items-center justify-center space-x-2 text-sm shadow-md transition-all duration-200"
          >
            <Download className="w-4 h-4" />
            <span>Download</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default QrModal;
