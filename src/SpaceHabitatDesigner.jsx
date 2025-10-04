import React, { useState, useEffect, useRef } from 'react';
import { Rocket, Users, Utensils, Zap, Shield, Plus, Trash2, X } from 'lucide-react';

// Анимированный фон со звездами



const StarField = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const stars = Array.from({ length: 200 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 1.5,
      speed: Math.random() * 0.5 + 0.1,
      opacity: Math.random()
    }));
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(100, 200, 255, ${star.opacity})`;
        ctx.fill();
        
        star.y += star.speed;
        star.opacity = Math.sin(Date.now() * 0.001 + star.x) * 0.5 + 0.5;
        
        if (star.y > canvas.height) {
          star.y = 0;
          star.x = Math.random() * canvas.width;
        }
      });
      
      requestAnimationFrame(animate);
    };
    
    animate();
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
};

// Модальное окно с анимацией
const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-cyan-400 rounded-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl shadow-cyan-500/50 animate-scale-in">
        <div className="sticky top-0 bg-slate-800 border-b border-cyan-400 p-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-cyan-400 animate-glow">{title}</h2>
          <button onClick={onClose} className="text-cyan-400 hover:text-cyan-300 transition hover:rotate-90 duration-300">
            <X size={24} />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
        <div className="sticky bottom-0 bg-slate-800 border-t border-cyan-400 p-4 flex justify-center">
          <button 
            onClick={onClose}
            className="px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold rounded-lg transition transform hover:scale-105 shadow-lg shadow-cyan-500/50 animate-pulse-subtle"
          >
            ОК
          </button>
        </div>
      </div>
    </div>
  );
};

// Главное приложение
export default function SpaceHabitatDesigner() {
  const [showTitul, setShowTitul] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');
  const [modal, setModal] = useState({ isOpen: false, title: '', content: null });
  
  // Состояния для базы экипажа
  const [crewDatabase, setCrewDatabase] = useState([]);
  const [crewForm, setCrewForm] = useState({ name: '', weight: 70, gender: 'М', room: '' });
  
  const showModal = (title, content) => {
    setModal({ isOpen: true, title, content });
  };
  
  const closeModal = () => {
    setModal({ isOpen: false, title: '', content: null });
  };
  
  // Навигация
  const pages = [
    { id: 'home', name: 'Анализ планировки', icon: Rocket },
    { id: 'crew', name: 'База экипажа', icon: Users },
    { id: 'food', name: 'Расчет пищи', icon: Utensils },
    { id: 'energy', name: 'Энергия', icon: Zap },
    { id: 'threats', name: 'Защита', icon: Shield },
  ];

  if (showTitul) {
  return (
    <div>
      <StarField />
      <TitulPage onEnter={() => setShowTitul(false)} />
    </div>
  );
}
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 text-cyan-50 relative overflow-hidden">
      <StarField />
      
      {/* Навигация */}
      <nav className="bg-gradient-to-r from-cyan-600 to-cyan-700 shadow-lg shadow-cyan-500/50 sticky top-0 z-40 backdrop-blur-sm bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white py-4 flex items-center gap-2 animate-slide-in">
              <Rocket className="w-8 h-8 animate-float" />
              Space Habitat Designer
            </h1>
            <div className="flex gap-1">
              {pages.map(page => {
                const Icon = page.icon;
                return (
                  <button
                    key={page.id}
                    onClick={() => setCurrentPage(page.id)}
                    className={`px-4 py-4 font-bold transition-all duration-300 flex items-center gap-2 border-b-4 relative overflow-hidden group ${
                      currentPage === page.id
                        ? 'bg-cyan-500 border-cyan-300 text-white'
                        : 'border-transparent hover:bg-cyan-600 text-cyan-100'
                    }`}
                  >
                    <Icon size={20} className="group-hover:scale-110 transition-transform duration-300" />
                    <span className="hidden md:inline">{page.name}</span>
                    {currentPage !== page.id && (
                      <span className="absolute inset-0 bg-cyan-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
      
      {/* Контент страниц */}
      <div className="max-w-7xl mx-auto p-4 md:p-8 relative z-10">
        {currentPage === 'home' && <HomePage showModal={showModal} />}
        {currentPage === 'crew' && <CrewPage showModal={showModal} crewDatabase={crewDatabase} setCrewDatabase={setCrewDatabase} crewForm={crewForm} setCrewForm={setCrewForm} />}
        {currentPage === 'food' && <FoodPage showModal={showModal} />}
        {currentPage === 'energy' && <EnergyPage showModal={showModal} />}
        {currentPage === 'threats' && <ThreatsPage showModal={showModal} />}
      </div>
      
      {/* Модальное окно */}
      <Modal isOpen={modal.isOpen} onClose={closeModal} title={modal.title}>
        {modal.content}
      </Modal>
      
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scale-in {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes glow {
          0%, 100% { text-shadow: 0 0 10px rgba(34, 211, 238, 0.5); }
          50% { text-shadow: 0 0 20px rgba(34, 211, 238, 0.8); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes slide-in {
          from { transform: translateX(-50px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes pulse-subtle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-scale-in { animation: scale-in 0.3s ease-out; }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-slide-in { animation: slide-in 0.5s ease-out; }
        .animate-pulse-subtle { animation: pulse-subtle 2s ease-in-out infinite; }
      `}</style>
    </div>
  );
}

// Титульная страница
function TitulPage({ showModal, onEnter }) {
  const rocketRef = useRef(null);
  const buttonRef = useRef(null);
  const [buttonPos, setButtonPos] = useState({ x: 0, y: 0 });
  const [isButtonRunning, setIsButtonRunning] = useState(false);
  const [hoverCount, setHoverCount] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  
  useEffect(() => {
    const rocket = rocketRef.current;
    if (!rocket) return;
    
    let posX = Math.random() * window.innerWidth;
    let posY = Math.random() * window.innerHeight;
    let velX = (Math.random() - 0.5) * 4;
    let velY = (Math.random() - 0.5) * 4;
    let rotation = 0;
    
    const animate = () => {
      posX += velX;
      posY += velY;
      
      // Отражение от границ с небольшим изменением скорости
      if (posX > window.innerWidth - 150 || posX < 50) {
        velX *= -1;
        velX += (Math.random() - 0.5) * 0.5;
      }
      if (posY > window.innerHeight - 150 || posY < 50) {
        velY *= -1;
        velY += (Math.random() - 0.5) * 0.5;
      }
      
      // Плавное вращение в направлении движения
      const targetRotation = Math.atan2(velY, velX);
      rotation += (targetRotation - rotation) * 0.1;
      
      rocket.style.left = `${posX}px`;
      rocket.style.top = `${posY}px`;
      rocket.style.transform = `rotate(${rotation}rad)`;
      
      requestAnimationFrame(animate);
    };
    
    animate();
  }, []);
  
  const handleButtonHover = (e) => {
    if (hoverCount < 3) {
      setIsButtonRunning(true);
      setHoverCount(hoverCount + 1);
      
      const maxX = window.innerWidth - 300;
      const maxY = window.innerHeight - 200;
      const newX = Math.random() * maxX;
      const newY = Math.random() * maxY;
      
      setButtonPos({ x: newX, y: newY });
      
      if (hoverCount === 0) {
        setShowMessage(true);
        setTimeout(() => setShowMessage(false), 2000);
      }
    } else {
      setIsButtonRunning(false);
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* 3D Ракета с эффектами */}
      <div 
        ref={rocketRef}
        className="absolute z-5 pointer-events-none"
        style={{ 
          width: '120px',
          height: '120px',
          filter: 'drop-shadow(0 0 20px rgba(34, 211, 238, 0.6))'
        }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Тело ракеты */}
          <ellipse cx="50" cy="60" rx="15" ry="30" fill="url(#rocketGradient)" />
          <ellipse cx="50" cy="60" rx="12" ry="27" fill="url(#rocketGradient2)" />
          
          {/* Нос ракеты */}
          <path d="M 50 20 L 35 45 L 65 45 Z" fill="#22d3ee" />
          <path d="M 50 20 L 38 45 L 62 45 Z" fill="#06b6d4" />
          
          {/* Окно */}
          <circle cx="50" cy="50" r="6" fill="#0ea5e9" opacity="0.8" />
          <circle cx="50" cy="50" r="4" fill="#38bdf8" opacity="0.6" />
          
          {/* Крылья */}
          <path d="M 35 70 L 20 90 L 35 85 Z" fill="#22d3ee" />
          <path d="M 65 70 L 80 90 L 65 85 Z" fill="#22d3ee" />
          
          {/* Двигатель */}
          <ellipse cx="50" cy="90" rx="8" ry="5" fill="#0e7490" />
          
          {/* Огонь из двигателя */}
          <ellipse cx="50" cy="95" rx="6" ry="8" fill="#f97316" opacity="0.8">
            <animate attributeName="ry" values="8;12;8" dur="0.3s" repeatCount="indefinite" />
          </ellipse>
          <ellipse cx="50" cy="98" rx="4" ry="6" fill="#fbbf24" opacity="0.9">
            <animate attributeName="ry" values="6;10;6" dur="0.25s" repeatCount="indefinite" />
          </ellipse>
          
          <defs>
            <linearGradient id="rocketGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0891b2" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
            <linearGradient id="rocketGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#67e8f9" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      
      
      {/* Главный контент */}
      <div className="z-20 text-center space-y-12 animate-fade-in">
        <div className="space-y-4">
          <h1 className="text-9xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent animate-glow tracking-wider">
            SIRENIX
          </h1>
          <div className="h-1 w-64 mx-auto bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
        </div>
        
        <div className="space-y-4">
          <p className="text-3xl text-cyan-300 font-light">Space Habitat Designer</p>
          <p className="text-xl text-cyan-500">Create your perfect space habitat</p>
        </div>
        
        {/* Убегающая кнопка */}
        <div className="relative h-32 flex items-center justify-center">
          <button 
            ref={buttonRef}
            onMouseEnter={handleButtonHover}
            onClick={onEnter}
            className="px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold text-xl rounded-lg transition-all duration-300 transform hover:scale-110 shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-500/70 active:scale-95"
            style={
              isButtonRunning && hoverCount < 3
                ? {
                    position: 'fixed',
                    left: `${buttonPos.x}px`,
                    top: `${buttonPos.y}px`,
                    transition: 'all 0.3s ease-out'
                  }
                : {}
            }
          >
            {hoverCount === 0 && 'Начать проектирование'}
            {hoverCount === 1 && 'Почти поймал!'}
            {hoverCount === 2 && 'Еще разок!'}
            {hoverCount >= 3 && 'Молодец! Нажимай!'}
          </button>
        </div>
        
        <p className="text-sm text-cyan-600 italic">
          {hoverCount < 3 ? 'Подсказка: попробуй навести на кнопку...' : 'Теперь можешь нажать!'}
        </p>
      </div>
      
      {/* Футер */}
      <div className="absolute bottom-8 z-20 text-center animate-fade-in space-y-2">
        <div className="flex items-center justify-center gap-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-cyan-400"></div>
          <p className="text-2xl text-cyan-400 font-bold">2025</p>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-cyan-400"></div>
        </div>
        <p className="text-lg text-cyan-300">NASA Space Apps Challenge</p>
      </div>
    </div>
  );
}

// Страница 1: 3D Дизайнер
function HomePage({ showModal }) {
  const [habitat, setHabitat] = useState({
    shape: 'cylinder',
    dim1: 8,
    dim2: 10,
    crew: 4
  });
  
  const zones = [
    { name: 'Управление отходами', base: 2 },
    { name: 'Термоконтроль', base: 3 },
    { name: 'Жизнеобеспечение', base: 4 },
    { name: 'Связь', base: 1.5 },
    { name: 'Энергоснабжение', base: 3 },
    { name: 'Хранение', base: 2.5 },
    { name: 'Питание', base: 5 },
    { name: 'Медицина', base: 2 },
    { name: 'Сон и отдых', base: 12 },
    { name: 'Физ. упражнения', base: 15 },
  ];
  
  const analyzeHabitat = () => {
    const { shape, dim1, dim2, crew } = habitat;
    
    if (dim1 <= 0 || dim2 <= 0) {
      showModal('Ошибка', <div className="text-red-400">Введите корректные размеры модуля.</div>);
      return;
    }
    
    let volume, floorArea;
    if (shape === 'cylinder') {
      const r = dim1 / 2;
      volume = Math.PI * r * r * dim2;
      floorArea = Math.PI * r * r;
    } else if (shape === 'sphere') {
      const r = dim1 / 2;
      volume = (4/3) * Math.PI * Math.pow(r, 3);
      floorArea = 4 * Math.PI * r * r;
    } else {
      volume = dim1 * dim2 * (dim2/2);
      floorArea = dim1 * (dim2/2);
    }
    
    const totalArea = zones.reduce((sum, z) => sum + z.base * crew, 0);
    const warnings = [];
    
    zones.forEach(z => {
      const recommended = z.base * crew;
      const userArea = z.base * crew;
      if (userArea < recommended * 0.7) {
        warnings.push(`Зона "${z.name}" слишком мала`);
      }
    });
    
    if (totalArea > floorArea) {
      warnings.push('Суммарная площадь зон превышает площадь пола!');
    }
    
    const content = (
      <div className="space-y-3">
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors duration-200">Объем модуля: <strong className="text-cyan-400">{volume.toFixed(1)} м³</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors duration-200">Площадь пола: <strong className="text-cyan-400">{floorArea.toFixed(1)} м²</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors duration-200">Требуемая площадь зон: <strong className="text-cyan-400">{totalArea.toFixed(1)} м²</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors duration-200">Экипаж: <strong className="text-cyan-400">{crew} чел.</strong></div>
        
        {warnings.length > 0 ? (
          <>
            <hr className="border-red-400" />
            <p className="text-red-400 font-bold">Предупреждения:</p>
            {warnings.map((w, i) => <p key={i} className="text-red-300">⚠ {w}</p>)}
          </>
        ) : (
          <>
            <hr className="border-green-400" />
            <p className="text-green-400 font-bold">✓ Планировка соответствует рекомендациям NASA</p>
          </>
        )}
      </div>
    );
    
    showModal('Результаты анализа планировки', content);
  };
  
  return (
    <div className="animate-fade-in">
      <h1 className="text-4xl font-bold text-center mb-8 text-cyan-400 animate-glow">Анализ планировки космических модулей</h1>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-800 bg-opacity-90 rounded-xl p-6 shadow-xl border border-cyan-500 backdrop-blur-sm hover:border-cyan-400 transition-all duration-300 hover:shadow-cyan-500/30 hover:shadow-2xl">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Настройки модуля</h2>
          
          <label className="block mb-2 font-bold">Форма модуля:</label>
          <select 
            value={habitat.shape}
            onChange={(e) => setHabitat({...habitat, shape: e.target.value})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          >
            <option value="cylinder">Цилиндр</option>
            <option value="sphere">Сфера</option>
            <option value="rectangular">Прямоугольный</option>
          </select>
          
          <label className="block mb-2 font-bold">Основной размер (м):</label>
          <input 
            type="number"
            value={habitat.dim1}
            onChange={(e) => setHabitat({...habitat, dim1: parseFloat(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <label className="block mb-2 font-bold">Второй размер (м):</label>
          <input 
            type="number"
            value={habitat.dim2}
            onChange={(e) => setHabitat({...habitat, dim2: parseFloat(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <label className="block mb-2 font-bold">Число экипажа:</label>
          <input 
            type="number"
            value={habitat.crew}
            onChange={(e) => setHabitat({...habitat, crew: parseInt(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <button 
            onClick={analyzeHabitat}
            className="w-full mt-4 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 active:scale-95"
          >
            Анализ планировки
          </button>
        </div>
        
        <div className="bg-slate-800 bg-opacity-90 rounded-xl p-6 shadow-xl border border-cyan-500 backdrop-blur-sm hover:border-cyan-400 transition-all duration-300 hover:shadow-cyan-500/30 hover:shadow-2xl">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Функциональные зоны</h2>
          <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
            {zones.map((zone, i) => (
              <div 
                key={i} 
                className="bg-slate-700 p-3 rounded flex justify-between items-center hover:bg-slate-600 transition-all duration-200 hover:translate-x-1"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <span>{zone.name}</span>
                <span className="text-cyan-400 font-bold">{(zone.base * habitat.crew).toFixed(1)} м²</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Страница 2: База экипажа
function CrewPage({ showModal, crewDatabase, setCrewDatabase, crewForm, setCrewForm }) {
  const addCrew = () => {
    if (!crewForm.name) {
      showModal('Ошибка', <div className="text-red-400">Введите имя члена экипажа.</div>);
      return;
    }
    
    if (crewForm.weight < 30 || crewForm.weight > 150) {
      showModal('Ошибка', <div className="text-red-400">Введите корректный вес (30-150 кг).</div>);
      return;
    }
    
    if (!crewForm.room) {
      showModal('Ошибка', <div className="text-red-400">Укажите местоположение комнаты.</div>);
      return;
    }
    
    const newMember = {
      id: Date.now(),
      ...crewForm
    };
    
    setCrewDatabase([...crewDatabase, newMember]);
    
    const content = (
      <div className="space-y-3">
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">ID: <strong className="text-cyan-400">{newMember.id}</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Имя: <strong className="text-cyan-400">{newMember.name}</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Вес: <strong className="text-cyan-400">{newMember.weight} кг</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Пол: <strong className="text-cyan-400">{newMember.gender}</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Комната: <strong className="text-cyan-400">{newMember.room}</strong></div>
        <p className="text-green-400 font-bold mt-4">✓ Член экипажа успешно добавлен в базу данных</p>
      </div>
    );
    
    showModal('Успешно добавлено', content);
    setCrewForm({ name: '', weight: 70, gender: 'М', room: '' });
  };
  
  const removeCrew = (id) => {
    setCrewDatabase(crewDatabase.filter(c => c.id !== id));
    showModal('Успешно', <div className="text-green-400">✓ Член экипажа удален из базы данных.</div>);
  };
  
  const stats = {
    total: crewDatabase.length,
    male: crewDatabase.filter(c => c.gender === 'М').length,
    female: crewDatabase.filter(c => c.gender === 'Ж').length,
    avgWeight: crewDatabase.length > 0 
      ? (crewDatabase.reduce((sum, c) => sum + c.weight, 0) / crewDatabase.length).toFixed(1)
      : 0
  };
  
  return (
    <div className="animate-fade-in">
      <h1 className="text-4xl font-bold text-center mb-8 text-cyan-400 animate-glow">База данных экипажа</h1>
      
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-slate-800 bg-opacity-90 rounded-xl p-6 shadow-xl border border-cyan-500 backdrop-blur-sm hover:border-cyan-400 transition-all duration-300 hover:shadow-cyan-500/30 hover:shadow-2xl">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Добавить члена экипажа</h2>
          
          <label className="block mb-2 font-bold">Имя:</label>
          <input 
            type="text"
            value={crewForm.name}
            onChange={(e) => setCrewForm({...crewForm, name: e.target.value})}
            placeholder="Введите имя"
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <label className="block mb-2 font-bold">Вес (кг):</label>
          <input 
            type="number"
            value={crewForm.weight}
            onChange={(e) => setCrewForm({...crewForm, weight: parseFloat(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <label className="block mb-2 font-bold">Пол:</label>
          <select 
            value={crewForm.gender}
            onChange={(e) => setCrewForm({...crewForm, gender: e.target.value})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          >
            <option value="М">Мужской</option>
            <option value="Ж">Женский</option>
          </select>
          
          <label className="block mb-2 font-bold">Местоположение комнаты:</label>
          <input 
            type="text"
            value={crewForm.room}
            onChange={(e) => setCrewForm({...crewForm, room: e.target.value})}
            placeholder="Например: Модуль A-12"
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <button 
            onClick={addCrew}
            className="w-full mt-4 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 flex items-center justify-center gap-2 active:scale-95"
          >
            <Plus size={20} />
            Добавить в базу данных
          </button>
        </div>
        
        <div className="bg-slate-800 bg-opacity-90 rounded-xl p-6 shadow-xl border border-cyan-500 backdrop-blur-sm hover:border-cyan-400 transition-all duration-300 hover:shadow-cyan-500/30 hover:shadow-2xl">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Статистика экипажа</h2>
          <div className="space-y-3">
            <div className="bg-slate-700 p-4 rounded hover:bg-slate-600 transition-all duration-200 hover:translate-x-1">Всего членов экипажа: <strong className="text-cyan-400">{stats.total}</strong></div>
            <div className="bg-slate-700 p-4 rounded hover:bg-slate-600 transition-all duration-200 hover:translate-x-1">Мужчин: <strong className="text-cyan-400">{stats.male}</strong></div>
            <div className="bg-slate-700 p-4 rounded hover:bg-slate-600 transition-all duration-200 hover:translate-x-1">Женщин: <strong className="text-cyan-400">{stats.female}</strong></div>
            <div className="bg-slate-700 p-4 rounded hover:bg-slate-600 transition-all duration-200 hover:translate-x-1">Средний вес: <strong className="text-cyan-400">{stats.avgWeight} кг</strong></div>
          </div>
        </div>
      </div>
      
      <div className="bg-slate-800 bg-opacity-90 rounded-xl p-6 shadow-xl border border-cyan-500 backdrop-blur-sm hover:border-cyan-400 transition-all duration-300 hover:shadow-cyan-500/30 hover:shadow-2xl">
        <h2 className="text-2xl font-bold mb-4 text-cyan-400">Список экипажа</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-cyan-700">
                <th className="p-3 text-left">ID</th>
                <th className="p-3 text-left">Имя</th>
                <th className="p-3 text-left">Вес (кг)</th>
                <th className="p-3 text-left">Пол</th>
                <th className="p-3 text-left">Комната</th>
                <th className="p-3 text-left">Действие</th>
              </tr>
            </thead>
            <tbody>
              {crewDatabase.map(member => (
                <tr key={member.id} className="border-b border-cyan-800 hover:bg-slate-700 transition-colors duration-200">
                  <td className="p-3">{member.id}</td>
                  <td className="p-3">{member.name}</td>
                  <td className="p-3">{member.weight}</td>
                  <td className="p-3">{member.gender}</td>
                  <td className="p-3">{member.room}</td>
                  <td className="p-3">
                    <button 
                      onClick={() => removeCrew(member.id)}
                      className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded transition-all duration-200 flex items-center gap-1 hover:scale-105 active:scale-95"
                    >
                      <Trash2 size={16} />
                      Удалить
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {crewDatabase.length === 0 && (
            <div className="text-center py-8 text-slate-400">База данных пуста. Добавьте первого члена экипажа.</div>
          )}
        </div>
      </div>
      
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(51, 65, 85, 0.5);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(34, 211, 238, 0.5);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(34, 211, 238, 0.7);
        }
      `}</style>
    </div>
  );
}

// Страница 3: Расчет пищи
function FoodPage({ showModal }) {
  const [foodParams, setFoodParams] = useState({
    missionYears: 5,
    crewSize: 100,
    caloriesPerKg: 3000,
    avgWeight: 70,
    avgHeight: 170,
    avgAge: 35,
    activityCoef: 1.375
  });
  
  const calculateFood = () => {
    const { missionYears, crewSize, caloriesPerKg, avgWeight, avgHeight, avgAge, activityCoef } = foodParams;
    
    if (!missionYears || !crewSize || !caloriesPerKg) {
      showModal('Ошибка', <div className="text-red-400">Заполните все обязательные поля.</div>);
      return;
    }
    
    const bmr = 10 * avgWeight + 6.25 * avgHeight - 5 * avgAge + 5;
    const dailyCaloriesPerPerson = bmr * activityCoef;
    const dailyCaloriesTotal = dailyCaloriesPerPerson * crewSize;
    const missionDays = missionYears * 365;
    const totalCalories = dailyCaloriesTotal * missionDays;
    const totalFoodMass = totalCalories / caloriesPerKg;
    
    const content = (
      <div className="space-y-3">
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Длительность миссии: <strong className="text-cyan-400">{missionYears} лет ({missionDays} дней)</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Размер экипажа: <strong className="text-cyan-400">{crewSize} чел.</strong></div>
        <hr className="border-cyan-600" />
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Суточные калории на человека: <strong className="text-cyan-400">{dailyCaloriesPerPerson.toFixed(0)} ккал</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Суточные калории для экипажа: <strong className="text-cyan-400">{dailyCaloriesTotal.toFixed(0)} ккал</strong></div>
        <hr className="border-cyan-600" />
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Общие калории за миссию: <strong className="text-cyan-400">{(totalCalories / 1000000).toFixed(2)} млн ккал</strong></div>
        <div className="bg-slate-700 p-3 rounded text-lg hover:bg-slate-600 transition-colors">Необходимая масса пищи: <strong className="text-cyan-400">{totalFoodMass.toFixed(2)} кг</strong></div>
        <div className="bg-slate-700 p-3 rounded text-green-400 hover:bg-slate-600 transition-colors">или <strong>{(totalFoodMass / 1000).toFixed(2)} тонн</strong></div>
      </div>
    );
    
    showModal('Результаты расчета потребности в пище', content);
  };
  
  return (
    <div className="animate-fade-in">
      <h1 className="text-4xl font-bold text-center mb-8 text-cyan-400 animate-glow">Расчет потребности в пище для экипажа</h1>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-800 bg-opacity-90 rounded-xl p-6 shadow-xl border border-cyan-500 backdrop-blur-sm hover:border-cyan-400 transition-all duration-300 hover:shadow-cyan-500/30 hover:shadow-2xl">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Параметры миссии</h2>
          
          <label className="block mb-2 font-bold">Длительность миссии (лет):</label>
          <input 
            type="number"
            value={foodParams.missionYears}
            onChange={(e) => setFoodParams({...foodParams, missionYears: parseFloat(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <label className="block mb-2 font-bold">Размер экипажа:</label>
          <input 
            type="number"
            value={foodParams.crewSize}
            onChange={(e) => setFoodParams({...foodParams, crewSize: parseInt(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <label className="block mb-2 font-bold">Калорийная плотность (ккал/кг):</label>
          <input 
            type="number"
            value={foodParams.caloriesPerKg}
            onChange={(e) => setFoodParams({...foodParams, caloriesPerKg: parseFloat(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <h3 className="text-xl font-bold mb-3 text-cyan-400 mt-6">Средние параметры экипажа</h3>
          
          <label className="block mb-2 font-bold">Средний вес (кг):</label>
          <input 
            type="number"
            value={foodParams.avgWeight}
            onChange={(e) => setFoodParams({...foodParams, avgWeight: parseFloat(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <label className="block mb-2 font-bold">Средний рост (см):</label>
          <input 
            type="number"
            value={foodParams.avgHeight}
            onChange={(e) => setFoodParams({...foodParams, avgHeight: parseFloat(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <label className="block mb-2 font-bold">Средний возраст (лет):</label>
          <input 
            type="number"
            value={foodParams.avgAge}
            onChange={(e) => setFoodParams({...foodParams, avgAge: parseInt(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <label className="block mb-2 font-bold">Коэффициент активности:</label>
          <select 
            value={foodParams.activityCoef}
            onChange={(e) => setFoodParams({...foodParams, activityCoef: parseFloat(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          >
            <option value="1.2">1.2 - Минимальная активность</option>
            <option value="1.375">1.375 - Низкая активность</option>
            <option value="1.55">1.55 - Умеренная активность</option>
            <option value="1.725">1.725 - Высокая активность</option>
            <option value="1.9">1.9 - Экстремальная активность</option>
          </select>
          
          <button 
            onClick={calculateFood}
            className="w-full mt-4 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 active:scale-95"
          >
            Рассчитать потребность в пище
          </button>
        </div>
        
        <div className="bg-slate-800 bg-opacity-90 rounded-xl p-6 shadow-xl border border-cyan-500 backdrop-blur-sm hover:border-cyan-400 transition-all duration-300 hover:shadow-cyan-500/30 hover:shadow-2xl">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Информация</h2>
          <div className="space-y-4 text-sm">
            <div className="bg-slate-700 p-4 rounded hover:bg-slate-600 transition-all duration-200">
              <h3 className="font-bold text-cyan-400 mb-2">Метод расчета:</h3>
              <p>Используется формула Миффлина-Сан Жеора для расчета базового метаболизма с учетом коэффициента активности.</p>
            </div>
            <div className="bg-slate-700 p-4 rounded hover:bg-slate-600 transition-all duration-200">
              <h3 className="font-bold text-cyan-400 mb-2">Коэффициенты активности:</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>1.2 - Сидячий образ жизни</li>
                <li>1.375 - Легкая активность</li>
                <li>1.55 - Умеренная активность</li>
                <li>1.725 - Высокая активность</li>
                <li>1.9 - Экстремальная активность</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Страница 4: Энергопотребление
function EnergyPage({ showModal }) {
  const [energyParams, setEnergyParams] = useState({
    population: 100000,
    lab: 12000,
    school: 10000,
    lifeSupport: 300,
    habitat: 150,
    recreation: 80,
    dynamicFactor: 10
  });
  
  const calculateEnergy = () => {
    const { population, lab, school, lifeSupport, habitat, recreation, dynamicFactor } = energyParams;
    
    if (!population || population <= 0) {
      showModal('Ошибка', <div className="text-red-400">Введите корректную численность населения.</div>);
      return;
    }
    
    const baseConsumption = (lab + school + lifeSupport + habitat + recreation) * population;
    const dynamicConsumption = baseConsumption * (1 + dynamicFactor / 100);
    const monthlyMWh = dynamicConsumption / 1000;
    const yearlyMWh = monthlyMWh * 12;
    
    const content = (
      <div className="space-y-3">
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Численность населения: <strong className="text-cyan-400">{population.toLocaleString()} чел.</strong></div>
        <hr className="border-cyan-600" />
        <h3 className="text-xl font-bold text-cyan-400">Компоненты энергопотребления:</h3>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Лаборатории: <strong className="text-cyan-400">{lab} кВт⋅ч/чел</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Образование: <strong className="text-cyan-400">{school} кВт⋅ч/чел</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Жизнеобеспечение: <strong className="text-cyan-400">{lifeSupport} кВт⋅ч/чел</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Жилые модули: <strong className="text-cyan-400">{habitat} кВт⋅ч/чел</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Рекреация: <strong className="text-cyan-400">{recreation} кВт⋅ч/чел</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Динамический фактор: <strong className="text-cyan-400">{dynamicFactor}%</strong></div>
        <hr className="border-cyan-600" />
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Базовое потребление: <strong className="text-cyan-400">{(baseConsumption / 1000000).toFixed(2)} ГВт⋅ч</strong></div>
        <div className="bg-slate-700 p-3 rounded text-lg hover:bg-slate-600 transition-colors">Энергопотребление в месяц: <strong className="text-cyan-400">{monthlyMWh.toFixed(2)} MWh</strong></div>
        <div className="bg-slate-700 p-3 rounded text-lg text-green-400 hover:bg-slate-600 transition-colors">Энергопотребление в год: <strong>{yearlyMWh.toFixed(2)} MWh</strong></div>
      </div>
    );
    
    showModal('Результаты расчета энергопотребления', content);
  };
  
  return (
    <div className="animate-fade-in">
      <h1 className="text-4xl font-bold text-center mb-8 text-cyan-400 animate-glow">Расчет энергопотребления станции</h1>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-800 bg-opacity-90 rounded-xl p-6 shadow-xl border border-cyan-500 backdrop-blur-sm hover:border-cyan-400 transition-all duration-300 hover:shadow-cyan-500/30 hover:shadow-2xl">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Базовые параметры</h2>
          
          <label className="block mb-2 font-bold">Численность населения:</label>
          <input 
            type="number"
            value={energyParams.population}
            onChange={(e) => setEnergyParams({...energyParams, population: parseInt(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <h3 className="text-xl font-bold mb-3 text-cyan-400 mt-6">Компоненты энергопотребления (кВт⋅ч/чел)</h3>
          
          <label className="block mb-2 font-bold">Лаборатории:</label>
          <input 
            type="number"
            value={energyParams.lab}
            onChange={(e) => setEnergyParams({...energyParams, lab: parseFloat(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <label className="block mb-2 font-bold">Образовательные учреждения:</label>
          <input 
            type="number"
            value={energyParams.school}
            onChange={(e) => setEnergyParams({...energyParams, school: parseFloat(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <label className="block mb-2 font-bold">Жизнеобеспечение:</label>
          <input 
            type="number"
            value={energyParams.lifeSupport}
            onChange={(e) => setEnergyParams({...energyParams, lifeSupport: parseFloat(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <label className="block mb-2 font-bold">Жилые модули:</label>
          <input 
            type="number"
            value={energyParams.habitat}
            onChange={(e) => setEnergyParams({...energyParams, habitat: parseFloat(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <label className="block mb-2 font-bold">Рекреация и спорт:</label>
          <input 
            type="number"
            value={energyParams.recreation}
            onChange={(e) => setEnergyParams({...energyParams, recreation: parseFloat(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <label className="block mb-2 font-bold">Динамический фактор (%):</label>
          <input 
            type="number"
            value={energyParams.dynamicFactor}
            onChange={(e) => setEnergyParams({...energyParams, dynamicFactor: parseFloat(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <button 
            onClick={calculateEnergy}
            className="w-full mt-4 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 active:scale-95"
          >
            Рассчитать энергопотребление
          </button>
        </div>
        
        <div className="bg-slate-800 bg-opacity-90 rounded-xl p-6 shadow-xl border border-cyan-500 backdrop-blur-sm hover:border-cyan-400 transition-all duration-300 hover:shadow-cyan-500/30 hover:shadow-2xl">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Методология</h2>
          <div className="space-y-4 text-sm">
            <div className="bg-slate-700 p-4 rounded hover:bg-slate-600 transition-all duration-200">
              <h3 className="font-bold text-cyan-400 mb-2">Этапы расчета:</h3>
              <ol className="list-decimal list-inside space-y-2">
                <li>Расчёт энергопотребления на человека</li>
                <li>Учёт динамических факторов (внеплановые работы)</li>
                <li>Суммирование месячной и годовой нагрузки</li>
              </ol>
            </div>
            <div className="bg-slate-700 p-4 rounded hover:bg-slate-600 transition-all duration-200">
              <h3 className="font-bold text-cyan-400 mb-2">Динамический фактор:</h3>
              <p>Учитывает непредвиденные события, пиковые нагрузки и резервные мощности системы.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Страница 5: Защита от угроз
function ThreatsPage({ showModal }) {
  const [threatParams, setThreatParams] = useState({
    type: 'debris',
    speed: 'low',
    radiation: 'low',
    magnetic: 'weak',
    distance: 1000
  });
  
  const analyzeThreat = () => {
    const { type, speed, radiation, magnetic, distance } = threatParams;
    
    const threatTypes = {
      debris: 'Космический мусор',
      highspeed: 'Высокоскоростные объекты',
      radiation: 'Радиационная угроза',
      magnetic: 'Магнитные аномалии'
    };
    
    const speedLabels = {
      low: 'Низкая скорость (< 1 км/с)',
      medium: 'Средняя скорость (1-5 км/с)',
      high: 'Высокая скорость (> 5 км/с)'
    };
    
    const radiationLabels = {
      low: 'Низкий уровень',
      medium: 'Средний уровень',
      high: 'Высокий уровень'
    };
    
    const magneticLabels = {
      weak: 'Слабое',
      moderate: 'Умеренное',
      strong: 'Сильное'
    };
    
    let protectionMethod = '';
    let responseAlgorithm = [];
    let threatLevel = 'низкий';
    let levelColor = 'text-green-400';
    
    if (speed === 'high' || radiation === 'high') {
      threatLevel = 'критический';
      levelColor = 'text-red-400';
      protectionMethod = 'Активная защита и эвакуация';
      responseAlgorithm = [
        'Немедленное оповещение экипажа',
        'Активация защитных систем',
        'Эвакуация персонала в защищенные зоны',
        'Маневр уклонения (если возможно)'
      ];
    } else if (speed === 'medium' || radiation === 'medium') {
      threatLevel = 'средний';
      levelColor = 'text-yellow-400';
      protectionMethod = 'Мониторинг угрозы';
      responseAlgorithm = [
        'Оповещение экипажа',
        'Наблюдение за угрозой',
        'Подготовка защитных систем'
      ];
    } else {
      threatLevel = 'низкий';
      levelColor = 'text-green-400';
      protectionMethod = 'Стандартный мониторинг';
      responseAlgorithm = [
        'Регистрация в системе',
        'Продолжение наблюдения'
      ];
    }
    
    if (magnetic === 'strong') {
      if (threatLevel === 'низкий') {
        threatLevel = 'средний';
        levelColor = 'text-yellow-400';
      }
      responseAlgorithm.push('Защита электронных систем');
    }
    
    const content = (
      <div className="space-y-3">
        <h3 className="text-xl font-bold text-cyan-400 mb-3">Анализ угрозы</h3>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Тип угрозы: <strong className="text-cyan-400">{threatTypes[type]}</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Скорость объекта: <strong className="text-cyan-400">{speedLabels[speed]}</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Уровень радиации: <strong className="text-cyan-400">{radiationLabels[radiation]}</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Магнитное поле: <strong className="text-cyan-400">{magneticLabels[magnetic]}</strong></div>
        <div className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">Расстояние: <strong className="text-cyan-400">{distance} км</strong></div>
        <hr className="border-cyan-600" />
        <div className="bg-slate-700 p-3 rounded text-lg hover:bg-slate-600 transition-colors">Уровень угрозы: <strong className={levelColor}>{threatLevel.toUpperCase()}</strong></div>
        <div className="bg-slate-700 p-3 rounded text-lg hover:bg-slate-600 transition-colors">Метод защиты: <strong className="text-cyan-400">{protectionMethod}</strong></div>
        <hr className="border-cyan-600" />
        <h3 className="text-xl font-bold text-cyan-400 mt-3">Алгоритм реагирования:</h3>
        {responseAlgorithm.map((step, i) => (
          <div key={i} className="bg-slate-700 p-3 rounded hover:bg-slate-600 transition-colors">{i + 1}. {step}</div>
        ))}
      </div>
    );
    
    showModal('Результаты анализа угрозы', content);
  };
  
  return (
    <div className="animate-fade-in">
      <h1 className="text-4xl font-bold text-center mb-8 text-cyan-400 animate-glow">Система защиты от искусственных угроз</h1>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-800 bg-opacity-90 rounded-xl p-6 shadow-xl border border-cyan-500 backdrop-blur-sm hover:border-cyan-400 transition-all duration-300 hover:shadow-cyan-500/30 hover:shadow-2xl">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Параметры угрозы</h2>
          
          <label className="block mb-2 font-bold">Тип угрозы:</label>
          <select 
            value={threatParams.type}
            onChange={(e) => setThreatParams({...threatParams, type: e.target.value})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          >
            <option value="debris">Космический мусор</option>
            <option value="highspeed">Высокоскоростные объекты</option>
            <option value="radiation">Радиационная угроза</option>
            <option value="magnetic">Магнитные аномалии</option>
          </select>
          
          <label className="block mb-2 font-bold">Скорость объекта:</label>
          <select 
            value={threatParams.speed}
            onChange={(e) => setThreatParams({...threatParams, speed: e.target.value})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          >
            <option value="low">Низкая скорость (&lt; 1 км/с)</option>
            <option value="medium">Средняя скорость (1-5 км/с)</option>
            <option value="high">Высокая скорость (&gt; 5 км/с)</option>
          </select>
          
          <label className="block mb-2 font-bold">Уровень радиации:</label>
          <select 
            value={threatParams.radiation}
            onChange={(e) => setThreatParams({...threatParams, radiation: e.target.value})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          >
            <option value="low">Низкий уровень</option>
            <option value="medium">Средний уровень</option>
            <option value="high">Высокий уровень</option>
          </select>
          
          <label className="block mb-2 font-bold">Интенсивность магнитного поля:</label>
          <select 
            value={threatParams.magnetic}
            onChange={(e) => setThreatParams({...threatParams, magnetic: e.target.value})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4
            focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          >
            <option value="weak">Слабое</option>
            <option value="moderate">Умеренное</option>
            <option value="strong">Сильное</option>
          </select>
          
          <label className="block mb-2 font-bold">Расстояние до объекта (км):</label>
          <input 
            type="number"
            value={threatParams.distance}
            onChange={(e) => setThreatParams({...threatParams, distance: parseFloat(e.target.value)})}
            className="w-full p-3 rounded bg-slate-700 text-cyan-100 border border-cyan-600 mb-4 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
          />
          
          <button 
            onClick={analyzeThreat}
            className="w-full mt-4 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 active:scale-95"
          >
            Анализировать угрозу
          </button>
        </div>
        
        <div className="bg-slate-800 bg-opacity-90 rounded-xl p-6 shadow-xl border border-cyan-500 backdrop-blur-sm hover:border-cyan-400 transition-all duration-300 hover:shadow-cyan-500/30 hover:shadow-2xl">
          <h2 className="text-2xl font-bold mb-4 text-cyan-400">Методология</h2>
          <div className="space-y-4 text-sm">
            <div className="bg-slate-700 p-4 rounded hover:bg-slate-600 transition-all duration-200">
              <h3 className="font-bold text-cyan-400 mb-2">Определение характеристик:</h3>
              <p>Система анализирует скорость объекта, уровень радиации и магнитное поле для оценки потенциальной угрозы.</p>
            </div>
            <div className="bg-slate-700 p-4 rounded hover:bg-slate-600 transition-all duration-200">
              <h3 className="font-bold text-cyan-400 mb-2">Алгоритмы реагирования:</h3>
              <p>Разработаны методы защиты, включающие мониторинг угрозы, предупреждение экипажа и активацию защитных систем.</p>
            </div>
            <div className="bg-slate-700 p-4 rounded hover:bg-slate-600 transition-all duration-200">
              <h3 className="font-bold text-cyan-400 mb-2">Уровни угроз:</h3>
              <ul className="list-disc list-inside space-y-1">
                <li className="text-green-400">Низкий - стандартный мониторинг</li>
                <li className="text-yellow-400">Средний - активный мониторинг</li>
                <li className="text-red-400">Критический - эвакуация</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}