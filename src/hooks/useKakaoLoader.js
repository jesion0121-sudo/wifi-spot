

import React, { useEffect, useState } from 'react'


let kakaoPromise
const useKakaoLoader = () => {
  const [ready, setReady] = useState(!!window.kakao?.maps)
  const [error, setError] = useState(null)

  useEffect(() => {
    if(window.kakao?.maps){
      setReady(true)
      return
    }

    const key = import.meta.env.VITE_KAKAO_APP_KEY

    if(!key){
      setError(new Error('VITE_KAKAO_APP_KEY 없음'))
      return
    }

  }, [])
  return {ready, error}
}

export default useKakaoLoader

