// @ts-nocheck
import React, { useState, useEffect, useRef } from 'react';

// --- Khởi tạo CDN (Tailwind & Chart.js) & CSS Tùy chỉnh ---
const injectSetup = (onReady) => {
  let isTailwindLoaded = !!document.getElementById('tailwind-cdn');
  let isChartLoaded = !!window.Chart;

  const checkReady = () => {
    if (isTailwindLoaded && isChartLoaded) {
      onReady(true);
    }
  };

  if (!isTailwindLoaded) {
    const script = document.createElement('script');
    script.id = 'tailwind-cdn';
    script.src = 'https://cdn.tailwindcss.com';
    script.onload = () => { isTailwindLoaded = true; checkReady(); };
    document.head.appendChild(script);
  }

  if (!isChartLoaded) {
    const script = document.createElement('script');
    script.id = 'chartjs-cdn';
    script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
    script.onload = () => { isChartLoaded = true; checkReady(); };
    document.head.appendChild(script);
  }

  if (!document.getElementById('custom-styles')) {
    const style = document.createElement('style');
    style.id = 'custom-styles';
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap');
      body {
        font-family: 'Inter', sans-serif;
        background-color: #fcfcf9;
        color: #1e293b;
      }
      .chart-container {
        position: relative; width: 100%; max-width: 600px; margin: 0 auto; height: 300px; max-height: 400px;
      }
      .glass-card {
        background: rgba(255, 255, 255, 0.8);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(226, 232, 240, 0.8);
      }
      .nav-active {
        background-color: #4f46e5; color: white; box-shadow: 0 4px 6px -1px rgba(79, 70, 229, 0.2);
      }
      .custom-scrollbar::-webkit-scrollbar { width: 4px; }
      .custom-scrollbar::-webkit-scrollbar-track { background: #f1f1f1; }
      .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
      .fade-in { animation: fadeIn 0.4s ease-out forwards; }
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(style);
  }

  checkReady();
};

// --- Dữ liệu Biểu đồ ---
const chartDataConfig = {
  leadTrend: {
    type: 'line',
    data: {
      labels: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'],
      datasets: [{
        label: 'Lead mới',
        data: [210, 350, 520, 204],
        borderColor: '#4f46e5',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        fill: true,
        tension: 0.4
      }]
    },
    options: { maintainAspectRatio: false, plugins: { legend: { display: false } } }
  },
  courseDist: {
    type: 'doughnut',
    data: {
      labels: ['IELTS', 'Giao tiếp', 'Toeic', 'Trẻ em', 'Du học'],
      datasets: [{
        data: [55, 20, 10, 10, 5],
        backgroundColor: ['#4f46e5', '#818cf8', '#a5b4fc', '#c7d2fe', '#e0e7ff'],
        borderWidth: 0
      }]
    },
    options: { maintainAspectRatio: false, cutout: '70%' }
  },
  sourcePerf: {
    type: 'bar',
    data: {
      labels: ['Facebook', 'Zalo', 'Website', 'Hotline', 'Referral'],
      datasets: [
        { label: 'Số lượng Lead', data: [580, 210, 320, 90, 84], backgroundColor: '#4f46e5' },
        { label: 'Số lượng Chốt', data: [110, 45, 120, 30, 40], backgroundColor: '#10b981' }
      ]
    },
    options: { maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
  },
  salesRank: {
    type: 'bar',
    data: {
      labels: ['Minh Tuấn', 'Ngọc Hà', 'Hoàng Nam', 'Bảo Anh', 'Thùy Chi'],
      datasets: [{
        label: 'Hợp đồng chốt',
        data: [42, 38, 35, 28, 22],
        backgroundColor: '#f59e0b'
      }]
    },
    options: { indexAxis: 'y', maintainAspectRatio: false, plugins: { legend: { display: false } } }
  }
};

// --- Component Vẽ Biểu đồ (Tái sử dụng) ---
const ChartCanvas = ({ config, extraHeight = false }) => {
  const canvasRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !window.Chart) return;
    
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }
    
    chartInstance.current = new window.Chart(canvasRef.current, config);
    
    return () => {
      if (chartInstance.current) chartInstance.current.destroy();
    };
  }, [config]);

  return (
    <div className="chart-container" style={extraHeight ? { height: '350px' } : {}}>
      <canvas ref={canvasRef}></canvas>
    </div>
  );
};

// --- Component Chính ---
export default function App() {
  const [isReady, setIsReady] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    injectSetup(setIsReady);
  }, []);

  const handleDataUpdate = (val) => {
    alert(`Đang cập nhật báo cáo cho ${val} ngày qua...`);
  };

  const getHeaderInfo = () => {
    switch (activeSection) {
      case 'overview': return { title: "Tổng quan Hệ thống", desc: "Tóm tắt các chỉ số vận hành quan trọng nhất của EduCore." };
      case 'marketing': return { title: "Phân tích Marketing", desc: "Hiệu quả các kênh tiếp cận và chi phí trên mỗi khách hàng." };
      case 'sales': return { title: "Hiệu suất Kinh doanh", desc: "Đánh giá năng lực tư vấn và tỷ lệ chuyển đổi của đội ngũ." };
      case 'ai': return { title: "AI Copilot Insights", desc: "Các dự báo thông minh giúp tối ưu hóa chiến lược kinh doanh." };
      default: return { title: "", desc: "" };
    }
  };

  const headerInfo = getHeaderInfo();

  if (!isReady) {
    return <div className="min-h-screen flex items-center justify-center font-sans text-slate-500">Đang tải dữ liệu báo cáo...</div>;
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans">
      
      {/* --- SIDEBAR --- */}
      <aside className="w-full md:w-72 bg-white border-r border-slate-200 p-6 flex flex-col shrink-0">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">E</div>
          <div>
            <h1 className="font-bold text-slate-800 leading-tight">EduCore</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Report Dashboard</p>
          </div>
        </div>

        <nav className="space-y-2 flex-1">
          <button 
            onClick={() => setActiveSection('overview')} 
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeSection === 'overview' ? 'nav-active' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <span>☷</span> Tổng quan
          </button>
          <button 
            onClick={() => setActiveSection('marketing')} 
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeSection === 'marketing' ? 'nav-active' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <span>◈</span> Marketing & Nguồn
          </button>
          <button 
            onClick={() => setActiveSection('sales')} 
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeSection === 'sales' ? 'nav-active' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <span>◀</span> Hiệu suất Kinh doanh
          </button>
          <button 
            onClick={() => setActiveSection('ai')} 
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${activeSection === 'ai' ? 'nav-active' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            <span>✦</span> Phân tích AI
          </button>
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-100">
          <div className="p-4 bg-slate-50 rounded-2xl">
            <p className="text-xs text-slate-500 mb-1 font-medium">Báo cáo tháng 05/2024</p>
            <p className="text-xs text-indigo-600 font-bold">Cập nhật: 5 phút trước</p>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <main className="flex-1 h-screen overflow-y-auto custom-scrollbar p-4 md:p-10">
        
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">{headerInfo.title}</h2>
            <p className="text-slate-500">{headerInfo.desc}</p>
          </div>
          <div className="flex items-center gap-3">
            <select onChange={(e) => handleDataUpdate(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none">
              <option value="30">30 ngày qua</option>
              <option value="7">7 ngày qua</option>
              <option value="90">Quý này</option>
            </select>
            <button onClick={() => window.print()} className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all">
              Xuất PDF
            </button>
          </div>
        </header>

        <div>
          
          {/* SECTION: OVERVIEW */}
          {activeSection === 'overview' && (
            <div className="fade-in space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="glass-card p-6 rounded-3xl shadow-sm">
                  <p className="text-slate-500 text-sm font-medium mb-1">Tổng Lead mới</p>
                  <h3 className="text-3xl font-bold text-slate-800">1,284</h3>
                  <div className="mt-2 text-emerald-600 text-xs font-bold">▲ 12% so với tháng trước</div>
                </div>
                <div className="glass-card p-6 rounded-3xl shadow-sm">
                  <p className="text-slate-500 text-sm font-medium mb-1">Tỷ lệ Chốt (CWR)</p>
                  <h3 className="text-3xl font-bold text-indigo-600">24.5%</h3>
                  <div className="mt-2 text-emerald-600 text-xs font-bold">▲ 2.1% tối ưu hóa</div>
                </div>
                <div className="glass-card p-6 rounded-3xl shadow-sm">
                  <p className="text-slate-500 text-sm font-medium mb-1">Doanh thu dự kiến</p>
                  <h3 className="text-3xl font-bold text-slate-800">1.2B</h3>
                  <div className="mt-2 text-slate-400 text-xs font-medium">Dựa trên lead tiềm năng</div>
                </div>
                <div className="glass-card p-6 rounded-3xl shadow-sm">
                  <p className="text-slate-500 text-sm font-medium mb-1">Điểm hài lòng AI</p>
                  <h3 className="text-3xl font-bold text-amber-500">8.8/10</h3>
                  <div className="mt-2 text-slate-400 text-xs font-medium">Chỉ số tương tác tích cực</div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="glass-card p-6 rounded-3xl shadow-sm">
                  <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2"><span>📈</span> Xu hướng Lead theo thời gian</h4>
                  <ChartCanvas config={chartDataConfig.leadTrend} />
                  <p className="mt-4 text-sm text-slate-500 italic">Ghi chú: Lượng lead tăng mạnh vào tuần thứ 3 do chiến dịch "Hè rực rỡ".</p>
                </div>
                <div className="glass-card p-6 rounded-3xl shadow-sm">
                  <h4 className="font-bold text-slate-800 mb-6 flex items-center gap-2"><span>🎯</span> Phân bổ Khóa học quan tâm</h4>
                  <ChartCanvas config={chartDataConfig.courseDist} />
                  <p className="mt-4 text-sm text-slate-500 italic">Ghi chú: IELTS vẫn chiếm tỷ trọng cao nhất (55%) trong phễu khách hàng.</p>
                </div>
              </div>
            </div>
          )}

          {/* SECTION: MARKETING */}
          {activeSection === 'marketing' && (
            <div className="fade-in space-y-8">
              <div className="bg-indigo-900 text-white p-8 rounded-3xl shadow-xl overflow-hidden relative">
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-2">Phân tích Nguồn Khách hàng</h3>
                  <p className="text-indigo-200 max-w-lg">Báo cáo này giúp bộ phận Marketing tối ưu ngân sách bằng cách xác định kênh có chi phí trên mỗi lead (CPL) thấp nhất.</p>
                </div>
                <div className="absolute right-0 top-0 opacity-10 text-[120px] font-bold select-none">DATA</div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-card p-6 rounded-3xl shadow-sm">
                  <h4 className="font-bold text-slate-800 mb-6">Hiệu quả theo từng Kênh</h4>
                  <ChartCanvas config={chartDataConfig.sourcePerf} extraHeight={true} />
                </div>
                <div className="space-y-6">
                  <div className="glass-card p-6 rounded-3xl shadow-sm border-l-4 border-indigo-500">
                    <h5 className="font-bold text-slate-800 mb-2">Kênh Lead tốt nhất</h5>
                    <p className="text-2xl font-bold text-indigo-600">Facebook Ads</p>
                    <p className="text-sm text-slate-500 mt-1">Chiếm 45% tổng lượng lead đầu vào.</p>
                  </div>
                  <div className="glass-card p-6 rounded-3xl shadow-sm border-l-4 border-emerald-500">
                    <h5 className="font-bold text-slate-800 mb-2">Tỷ lệ chuyển đổi cao nhất</h5>
                    <p className="text-2xl font-bold text-emerald-600">Website Organic</p>
                    <p className="text-sm text-slate-500 mt-1">Khách hàng tự tìm kiếm có tỷ lệ chốt lên tới 35%.</p>
                  </div>
                  <div className="glass-card p-6 rounded-3xl shadow-sm border-l-4 border-amber-500">
                    <h5 className="font-bold text-slate-800 mb-2">Chi phí/Lead trung bình</h5>
                    <p className="text-2xl font-bold text-amber-600">45,000đ</p>
                    <p className="text-sm text-slate-500 mt-1">Giảm 8% so với quý trước.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECTION: SALES */}
          {activeSection === 'sales' && (
            <div className="fade-in space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="glass-card p-6 rounded-3xl shadow-sm">
                  <h4 className="font-bold text-slate-800 mb-6">Xếp hạng Hiệu suất Tư vấn viên</h4>
                  <ChartCanvas config={chartDataConfig.salesRank} />
                </div>
                <div className="glass-card p-6 rounded-3xl shadow-sm">
                  <h4 className="font-bold text-slate-800 mb-4">Danh sách Top Performer</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center font-bold">1</div>
                        <div>
                          <p className="font-bold text-slate-800">Nguyễn Minh Tuấn</p>
                          <p className="text-xs text-slate-500">42 hợp đồng / tháng</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-emerald-600">98% KPI</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-200 text-slate-600 rounded-full flex items-center justify-center font-bold">2</div>
                        <div>
                          <p className="font-bold text-slate-800">Trần Ngọc Hà</p>
                          <p className="text-xs text-slate-500">38 hợp đồng / tháng</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-emerald-600">92% KPI</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-200 text-slate-600 rounded-full flex items-center justify-center font-bold">3</div>
                        <div>
                          <p className="font-bold text-slate-800">Lê Hoàng Nam</p>
                          <p className="text-xs text-slate-500">35 hợp đồng / tháng</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-indigo-600">88% KPI</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECTION: AI INSIGHTS */}
          {activeSection === 'ai' && (
            <div className="fade-in space-y-8">
              <div className="p-8 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl text-white shadow-2xl relative overflow-hidden">
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                  <div className="text-center md:text-left">
                    <h3 className="text-3xl font-bold mb-4">Dự báo thông minh từ AI</h3>
                    <p className="text-indigo-100 text-lg opacity-90">Hệ thống đã phân tích hơn 5,000 hoạt động chăm sóc để đưa ra các gợi ý chiến lược cho tháng tới.</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                    <p className="text-sm font-medium mb-2 uppercase tracking-widest text-indigo-200">Độ chính xác mô hình</p>
                    <div className="text-4xl font-black">94.2%</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="glass-card p-6 rounded-3xl shadow-sm border-t-4 border-purple-500">
                  <div className="text-2xl mb-4">🧠</div>
                  <h5 className="font-bold text-slate-800 mb-2">Tối ưu hóa thời gian gọi</h5>
                  <p className="text-sm text-slate-600 leading-relaxed">Dữ liệu cho thấy khách hàng tiềm năng khóa IELTS có tỷ lệ nghe máy cao nhất vào lúc <strong>19:00 - 20:30</strong> tối Thứ Ba và Thứ Năm.</p>
                </div>
                <div className="glass-card p-6 rounded-3xl shadow-sm border-t-4 border-indigo-500">
                  <div className="text-2xl mb-4">💬</div>
                  <h5 className="font-bold text-slate-800 mb-2">Phân tích sắc thái (Sentiment)</h5>
                  <p className="text-sm text-slate-600 leading-relaxed">80% khách hàng từ chối đều nhắc đến từ khóa "học phí". Đề xuất: Triển khai chương trình trả góp để tăng tỷ lệ chuyển đổi thêm 15%.</p>
                </div>
                <div className="glass-card p-6 rounded-3xl shadow-sm border-t-4 border-emerald-500">
                  <div className="text-2xl mb-4">🔥</div>
                  <h5 className="font-bold text-slate-800 mb-2">Nhóm Lead "Nóng"</h5>
                  <p className="text-sm text-slate-600 leading-relaxed">AI phát hiện 124 Lead đang ở trạng thái chờ có hành vi truy cập bảng giá 3 lần trong ngày hôm nay. Hãy ưu tiên chăm sóc ngay.</p>
                </div>
              </div>
            </div>
          )}

        </div>

        <footer className="mt-20 pt-8 border-t border-slate-200 text-center text-slate-400 text-sm pb-10">
          &copy; 2024 EduCore CRM Intelligence Hub. Thiết kế cho sự tăng trưởng bền vững.
        </footer>
      </main>
    </div>
  );
}