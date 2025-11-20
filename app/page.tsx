'use client'

import dynamic from 'next/dynamic'

const SC6000MScene = dynamic(() => import('../components/SC6000MScene'), {
  ssr: false,
  loading: () => (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontSize: '24px'
    }}>
      Loading 3D Scene...
    </div>
  )
})

export default function Home() {
  return <SC6000MScene />
}
