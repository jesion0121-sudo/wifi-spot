import React, { useMemo, useState, useEffect } from 'react'
import MapView ,{getDirectionUrl} from '../components/MapView'
import bikeData from '../assets/seoul_bike_stations.json'
import { useLocation } from 'react-router-dom'


const typeButtons = [
  { key: 'ALL', label: '전체' },
  { key: 'QR', label: 'QR' },
  { key: 'LCD', label: 'LCD' },
  { key: 'LCD&QR', label: 'LCD,QR' },
]

const MapPage = () => {
  const [q, setQ] = useState('')
  const [typeFilter, setTypeFilter] = useState('ALL')
  const [selectedSpot, setSelectedSpot] = useState(null)
  const { state } = useLocation()

  useEffect(() => {
    if (state?.selectedSpot) {
      setSelectedSpot(state.selectedSpot)
    }
  }, [state?.selectedSpot])

  const typeFilterBtn = (type) => {
    if (typeFilter === 'ALL') return true

    if (!type) return false

    if (typeFilter === 'QR')
      return type === 'QR' || type === 'LCD,QR'

    if (typeFilter === 'LCD')
      return type === 'LCD' || type === 'LCD,QR'

    if (typeFilter === 'LCD&QR')
      return type === 'LCD,QR'

    return true
  }

  const filtered = useMemo(() => {
    const keyword = q.trim().toLowerCase()

    return bikeData.filter((x) => {
      const matchesType = typeFilterBtn(x.operation_type)
      const matchesKeyword = (x.station_name + " " + x.address)
        .toLowerCase()
        .includes(keyword)

      return matchesType && matchesKeyword
    }).slice(0, 50)
  }, [q, typeFilter])

  const isSameSpot = (a, b) => (
    a?.station_name == b?.station_name &&
      a?.lat == b?.lat &&
      a?.lng == b?.lng
  )
  

  const spotsToShow = useMemo(()=>{
    if (!selectedSpot) return filtered

    if(filtered.some((f)=>isSameSpot(f,selectedSpot))) {
      return filtered
    }
    return [selectedSpot, ...filtered]
  }, [filtered, selectedSpot])


  return (
    <div className='grid gap-4 lg:h-[calc(100vh-2rem)] lg:grid-cols-[360px_minmax(0,1fr)]'>
      <section className='flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm'>
        <div className='border-b border-slate-100 px-5 py-3'>
          <h1 className='text-base font-bold'>Map</h1>
          <p className='text-xs text-slate-500'>마커나 목록을 누르면 위치를 보여줘요</p>
        </div>
        <div className='grid h-[45vh] lg:h-auto lg:flex-1'>
          <MapView spots={spotsToShow} selectedSpot={selectedSpot} />
        </div>
      </section>
      <aside className='flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:order-first'>
        <div className='px-5 pt-4'>
          <h2 className='text-base font-bold'>따릉이 대여소</h2>
          <p className='mt-1 text-xs text-slate-500'>전체{bikeData.length.toLocaleString()}건 중
            <b className='text-blue-600'>
              {filtered.length}
            </b>
            건 표시
          </p>
        </div>
        <div className='flex-col border-b border-slate-100 px-5 py-1'>
          <div className='flex gap-2 border-b border-slate-100 py-3'>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className='min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10'
              type="text" placeholder='장소나 이름을 검색하세요' />
            <button className='shrink-0 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700'>검색</button>
          </div>
          <div className='flex gap-1 border-b border-slate-100'>
            {typeButtons.map((btn) => {
              const isActive = typeFilter === btn.key
              return (
                <button
                  type='button'
                  key={btn.key}
                  onClick={() => setTypeFilter(btn.key)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${isActive
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                >
                  {btn.key}
                </button>
              )
            })}
          </div>
        </div>
        <ul className='max-h-[60vh] flex-1 space-y-2 overflow-auto p-3 lg:max-h-none'>
          {filtered.map((item, idx) => (
            <li
              onClick={() => setSelectedSpot(item)}
              key={idx}
              className={`cursor-pointer rounded-xl border p-3 transition ${selectedSpot?.station_name === item.station_name
                ? 'border-blue-500 bg-blue-50/60 ring-2 ring-blue-500/20'
                : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}>
              <div className='min-w-0'>
                <div className='truncate text-sm font-semibold'>
                  {item.station_name}
                </div>
                <div className='mt-0.5 truncate text-xs text-slate-500'>
                  {item.address}
                </div>
                <div className='mt-2 flex flex-wrap items-center gap-1.5 text-[11px]'>
                  {item.operation_type && (
                    <span className='rounded-md bg-slate-100 px-1.5 py-0.5 text-slate-600'>{item.operation_type}</span>
                  )}
                  {item.total_racks && (
                    <span className='rounded-md bg-slate-100 px-1.5 py-0.5 text-slate-600'>총 거치대 수 : {item.total_racks}</span>
                  )}
                </div>

              </div>
              <a href={getDirectionUrl(item)} target="_blank" rel="noreferrer" className="mt-2 inline-block rounded bg-yellow-300 px-2 py-0.5 text-xs font-semibold text-slate-900">
                길찾기
              </a>
            </li>
          ))}

        </ul >
      </aside >
    </div >
  )
}

export default MapPage