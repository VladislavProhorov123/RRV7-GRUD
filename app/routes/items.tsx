import React from 'react'
import { supabase } from '~/supabase-client'
import type { Route } from '../+types/root'

export async function loader() {
  const { data, error } = await supabase.from('items').select('*')

  if (error) {
    return { error: error.message }
  }

  return { data }
}

export default function items({}: Route.ComponentProps) {
  return (
    <div>items</div>
  )
}
