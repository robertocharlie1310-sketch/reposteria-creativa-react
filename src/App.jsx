import React, { useState, useEffect } from 'react';
import { ChefHat, ShoppingCart, CheckCircle, Info, ArrowRight, Star } from 'lucide-react';

// Mock de Datos de Productos (Basado en Instagram de Víctor)
const POSTRES_DATA = [
  {
    id: 1,
    nombre: "Pastel de Tres Leches",
    precioBase: 450,
    imagen: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=500&auto=format&fit=crop",
    descripcion: "Elaborado con nuestra receta secreta de la casa.",
    estrellas: 5
  },
  {
    id: 2,
    nombre: "Cheesecake de Frutos Rojos",
    precioBase: 380,
    imagen: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=500&auto=format&fit=crop",
    descripcion: "Base crujiente y mermelada artesanal.",
    estrellas: 4
  },
  {
    id: 3,
    nombre: "Macarons Franceses",
    precioBase: 250,
    imagen: "https://images.unsplash.com/photo-1569864358642-9d16197022c4?q=80&w=500&auto=format&fit=crop",
    descripcion: "Caja de 6 piezas con sabores mixtos.",
    estrellas: 5
  }
];

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [customization, setCustomization] = useState({
    tamaño: 'Mediano',
    mensaje: '',
  });

  const handleOrder = () => {
    setOrderConfirmed(true);
    // En una app real aquí se enviaría a Firebase/Base de Datos
    setTimeout(() => {
      setOrderConfirmed(false);
      setSelectedProduct(null);
      setCustomization({ tamaño: 'Mediano', mensaje: '' });
    }, 4000);
  };

  const calculateTotal = () => {
    if (!selectedProduct) return 0;
    const extras = customization.tamaño === 'Grande' ? 150 : (customization.tamaño === 'Chico' ? -50 : 0);
    return selectedProduct.precioBase + extras;
  };

  return (
    <div className="min-h-screen bg-pink-50 font-sans text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-sm p-4 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-pink-500 p-2 rounded-full text-white">
              <ChefHat size={24} />
            </div>
            <h1 className="text-xl font-bold text-gray-800">Repostería Creativa <span className="text-pink-500 font-light italic">GDL</span></h1>
          </div>
          <button className="relative p-2 text-gray-600 hover:text-pink-500 transition">
            <ShoppingCart size={24} />
            <span className="absolute top-0 right-0 bg-pink-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">1</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6">
        {/* Banner de Bienvenida */}
        <section className="bg-gradient-to-r from-pink-400 to-rose-400 rounded-3xl p-8 mb-10 text-white shadow-lg overflow-hidden relative">
          <div className="relative z-10 max-w-lg">
            <h2 className="text-3xl font-bold mb-2">¡Bienvenido al taller de Víctor Manuel!</h2>
            <p className="text-pink-50 opacity-90 mb-6">Creamos momentos dulces y memorables con diseños únicos y sabor artesanal.</p>
            <button className="bg-white text-pink-500 px-6 py-2 rounded-full font-semibold hover:shadow-md transition">Ver Especialidades</button>
          </div>
          <div className="absolute right-[-20px] bottom-[-20px] opacity-20">
             <ChefHat size={200} />
          </div>
        </section>

        {/* Catálogo (US01) */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              Nuestro Catálogo <span className="text-sm font-normal bg-pink-100 text-pink-600 px-2 py-1 rounded-lg">Sprint 1</span>
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {POSTRES_DATA.map((item) => (
                <div 
                  key={item.id} 
                  className={`bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer border-2 ${selectedProduct?.id === item.id ? 'border-pink-500' : 'border-transparent'}`}
                  onClick={() => { setSelectedProduct(item); setOrderConfirmed(false); }}
                >
                  <img src={item.imagen} alt={item.nombre} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-lg">{item.nombre}</h4>
                      <div className="flex items-center text-yellow-500">
                        <Star size={14} fill="currentColor" />
                        <span className="text-xs ml-1 text-gray-500">{item.estrellas}.0</span>
                      </div>
                    </div>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">{item.descripcion}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-pink-600 font-bold">${item.precioBase} MXN</span>
                      <button className="p-2 bg-pink-50 text-pink-500 rounded-lg hover:bg-pink-500 hover:text-white transition">
                        <ArrowRight size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Panel de Personalización (US02) */}
          <aside className="bg-white rounded-3xl p-6 shadow-md h-fit sticky top-24">
            {selectedProduct ? (
              <>
                <h3 className="text-xl font-bold mb-4">Personaliza tu Pedido</h3>
                <div className="mb-6">
                  <p className="text-sm text-gray-500 mb-2">Producto Seleccionado:</p>
                  <div className="bg-pink-50 p-3 rounded-xl flex items-center gap-3">
                    <img src={selectedProduct.imagen} className="w-12 h-12 rounded-lg object-cover" alt="prev" />
                    <span className="font-semibold text-sm">{selectedProduct.nombre}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold mb-2 block">Tamaño:</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Chico', 'Mediano', 'Grande'].map(t => (
                        <button
                          key={t}
                          onClick={() => setCustomization({...customization, tamaño: t})}
                          className={`py-2 text-xs rounded-lg border transition ${customization.tamaño === t ? 'bg-pink-500 text-white border-pink-500' : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-pink-300'}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold mb-2 block">Mensaje / Dedicatoria:</label>
                    <textarea 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-pink-500 outline-none"
                      placeholder="Ej: ¡Feliz Cumpleaños Mamá!"
                      rows="3"
                      maxLength="50"
                      value={customization.mensaje}
                      onChange={(e) => setCustomization({...customization, mensaje: e.target.value})}
                    />
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-bold text-gray-700">Total Estimado:</span>
                      <span className="text-2xl font-bold text-pink-600">${calculateTotal()}</span>
                    </div>

                    {!orderConfirmed ? (
                      <button 
                        onClick={handleOrder}
                        className="w-full bg-pink-500 text-white py-4 rounded-2xl font-bold shadow-lg shadow-pink-200 hover:bg-pink-600 transition flex items-center justify-center gap-2"
                      >
                        Enviar Pedido a Víctor
                      </button>
                    ) : (
                      <div className="bg-green-100 text-green-700 p-4 rounded-2xl flex items-center gap-3 animate-bounce">
                        <CheckCircle size={24} />
                        <span className="text-sm font-bold text-center">¡Pedido Enviado! Espera la notificación de Víctor.</span>
                      </div>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                  <Info size={32} />
                </div>
                <p className="text-gray-500 font-medium">Selecciona un postre del catálogo para comenzar tu personalización.</p>
              </div>
            )}
          </aside>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-100 p-8 mt-20">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-gray-400 text-sm">© 2025 Repostería Creativa GDL por Víctor Manuel Ortiz González.</p>
          <p className="text-pink-300 text-[10px] mt-2 italic font-mono uppercase tracking-widest">Desarrollado en React - Sprint 1 Completado</p>
        </div>
      </footer>
    </div>
  );
}