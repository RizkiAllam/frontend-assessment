import { Form, useLoaderData, useSubmit, useSearchParams } from 'react-router-dom';

interface Region { id: number; name: string; }
interface Regency extends Region { province_id: number; }
interface District extends Region { regency_id: number; }
interface RegionData { provinces: Region[]; regencies: Regency[]; districts: District[]; }

// eslint-disable-next-line react-refresh/only-export-components
export async function filterLoader() {
  const response = await fetch('/data/indonesia_regions.json');
  if (!response.ok) throw new Response("Failed to fetch regions", { status: 500 });
  return response.json();
}

export default function FilterPage() {
  const data = useLoaderData() as RegionData;
  const submit = useSubmit();
  const [searchParams] = useSearchParams();

  const selectedProvinceId = searchParams.get('province') || '';
  const selectedRegencyId = searchParams.get('regency') || '';
  const selectedDistrictId = searchParams.get('district') || '';

  const filteredRegencies = data.regencies?.filter(r => r.province_id.toString() === selectedProvinceId) || [];
  const filteredDistricts = data.districts?.filter(d => d.regency_id.toString() === selectedRegencyId) || [];

  const provinceName = data.provinces?.find(p => p.id.toString() === selectedProvinceId)?.name;
  const regencyName = data.regencies?.find(r => r.id.toString() === selectedRegencyId)?.name;
  const districtName = data.districts?.find(d => d.id.toString() === selectedDistrictId)?.name;

  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const formData = new FormData(e.currentTarget.form!);
    formData.delete('regency');
    formData.delete('district');
    submit(formData);
  };

  const handleRegencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const formData = new FormData(e.currentTarget.form!);
    formData.delete('district');
    submit(formData);
  };

  const handleReset = () => submit({});

  return (
    <div className="flex h-screen bg-white text-slate-800 font-sans overflow-hidden">
      
      {/* Sidebar */}
      <aside className="w-[320px] bg-white border-r border-slate-200 flex flex-col shrink-0">
        {/* Header / Logo */}
        <div className="p-8 pb-4 flex items-center gap-3">
          <div className="bg-blue-50 text-blue-500 p-2 rounded-full">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">Frontend Assessment</h1>
        </div>

        {/* Filter Form */}
        <div className="p-8 flex-1 flex flex-col">
          <h2 className="text-[11px] font-bold text-slate-400 tracking-wider mb-6">FILTER WILAYAH</h2>
          
          <Form className="flex flex-col gap-6 grow">
            {/* Province Select */}
            <div className="flex flex-col">
              <label htmlFor="province" className="text-xs font-bold mb-2 text-slate-500">PROVINSI</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                  </svg>
                </div>
                <select id="province" name="province" value={selectedProvinceId} onChange={handleProvinceChange} className="w-full pl-11 pr-10 py-3 bg-white border border-slate-300 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm font-medium text-slate-700 cursor-pointer">
                  <option value="" className="text-slate-400">Pilih Provinsi</option>
                  {data.provinces?.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3.5 pointer-events-none text-slate-400">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                </div>
              </div>
            </div>

            {/* Regency Select */}
            <div className="flex flex-col">
              <label htmlFor="regency" className="text-xs font-bold mb-2 text-slate-500">KOTA/KABUPATEN</label>
              <div className="relative">
                <div className={`absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none ${selectedProvinceId ? 'text-slate-400' : 'text-slate-300'}`}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                  </svg>
                </div>
                <select id="regency" name="regency" value={selectedRegencyId} onChange={handleRegencyChange} disabled={!selectedProvinceId} className="w-full pl-11 pr-10 py-3 bg-white border border-slate-300 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm font-medium text-slate-700 cursor-pointer disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed">
                  <option value="">Pilih Kota/Kabupaten</option>
                  {filteredRegencies.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
                <div className={`absolute inset-y-0 right-0 flex items-center pr-3.5 pointer-events-none ${selectedProvinceId ? 'text-slate-400' : 'text-slate-300'}`}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                </div>
              </div>
            </div>

            {/* District Select */}
            <div className="flex flex-col mb-auto">
              <label htmlFor="district" className="text-xs font-bold mb-2 text-slate-500">KECAMATAN</label>
              <div className="relative">
                <div className={`absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none ${selectedRegencyId ? 'text-slate-400' : 'text-slate-300'}`}>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <select id="district" name="district" value={selectedDistrictId} onChange={(e) => submit(e.currentTarget.form!)} disabled={!selectedRegencyId} className="w-full pl-11 pr-10 py-3 bg-white border border-slate-300 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm font-medium text-slate-700 cursor-pointer disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed">
                  <option value="">Pilih Kecamatan</option>
                  {filteredDistricts.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
                <div className={`absolute inset-y-0 right-0 flex items-center pr-3.5 pointer-events-none ${selectedRegencyId ? 'text-slate-400' : 'text-slate-300'}`}>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
                </div>
              </div>
            </div>

            {/* Reset Button */}
            <button type="button" onClick={handleReset} className="w-full mt-4 flex items-center justify-center gap-2 bg-white text-blue-600 border border-blue-600 py-3 rounded-xl text-sm font-bold hover:bg-blue-50 transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 10l4 4m0-4l-4 4" />
              </svg>
              RESET
            </button>
          </Form>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#fbfcfd]">
        
        {/* Topbar / Breadcrumb */}
        <header className="px-10 py-7 border-b border-slate-200 bg-white shrink-0">
          <nav className="breadcrumb text-sm font-semibold text-slate-400 flex flex-wrap items-center gap-3">
            <span className={!provinceName ? 'text-blue-500' : ''}>Indonesia</span>
            
            {provinceName && (
              <>
                <svg className="w-3.5 h-3.5 text-slate-300" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                <span className={!regencyName ? 'text-blue-500' : ''}>{provinceName}</span>
              </>
            )}
            
            {regencyName && (
              <>
                <svg className="w-3.5 h-3.5 text-slate-300" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                <span className={!districtName ? 'text-blue-500' : ''}>{regencyName}</span>
              </>
            )}
            
            {districtName && (
              <>
                <svg className="w-3.5 h-3.5 text-slate-300" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                <span className="text-blue-500">{districtName}</span>
              </>
            )}
          </nav>
        </header>

        {/* Display Content */}
        <main className="flex-1 overflow-y-auto flex items-center justify-center p-12">
          {provinceName ? (
            <div className="flex flex-col items-center max-w-2xl w-full text-center">
              
              {/* Province Display */}
              <div className="flex flex-col items-center animate-fade-in">
                <span className="text-xs font-bold text-blue-400 tracking-[0.2em] mb-4">PROVINSI</span>
                <h2 className="text-6xl font-extrabold text-[#111827] tracking-tight">{provinceName}</h2>
              </div>

              {/* Regency Display */}
              {regencyName && (
                <>
                  <svg className="w-6 h-6 text-slate-300 my-8" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
                  </svg>
                  <div className="flex flex-col items-center animate-fade-in">
                    <span className="text-xs font-bold text-blue-400 tracking-[0.2em] mb-4">KOTA / KABUPATEN</span>
                    <h2 className="text-6xl font-extrabold text-[#111827] tracking-tight">{regencyName}</h2>
                  </div>
                </>
              )}

              {/* District Display */}
              {districtName && (
                <>
                  <svg className="w-6 h-6 text-slate-300 my-8" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
                  </svg>
                  <div className="flex flex-col items-center animate-fade-in">
                    <span className="text-xs font-bold text-blue-400 tracking-[0.2em] mb-4">KECAMATAN</span>
                    <h2 className="text-6xl font-extrabold text-[#111827] tracking-tight">{districtName}</h2>
                  </div>
                </>
              )}

            </div>
          ) : (
            <div className="text-slate-400 flex flex-col items-center gap-4">
              <svg className="w-16 h-16 text-slate-200" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
              </svg>
              <p className="font-medium text-lg">Silakan pilih wilayah pada filter di samping.</p>
            </div>
          )}
        </main>
      </div>

    </div>
  );
}