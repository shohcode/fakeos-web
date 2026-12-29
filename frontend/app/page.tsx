import { redirect } from 'next/navigation'
import React from 'react'

function Home() {
  redirect('/desktop')
}

export default Home