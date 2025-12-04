import React from 'react'
import { Form, redirect, type ActionFunctionArgs } from 'react-router'
import { supabase } from '~/supabase-client'

export function meta() {
  return [
    { title: "New Item | RRV7 Grud" },
    {name: 'description', content: "Create a new item using our Supabase Grud app"},
  ]
}

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData()
  const title = formData.get('title') as string
  const description = formData.get('description') as string

  if (!title || !description) {
    return { error: "TItle and content are required" }
  }

  const { error } = await supabase.from("items").insert({ title, description })

  if (error) {
    return { error: error.message }
  }

  return redirect('/')
}

export default function newItem() {
  return (
    <div className='max-w-md mx-auto'>
      <h2 className='text-wxl font-bold mb-4'>Create New Item</h2>
      <Form method='post' className='space-y-4 bg-white p-4 rounded shadow'>
        <div className="">
          <label className='block text-gray-700' htmlFor="">Title</label>
          <input className='border border-gray-300 rounded px-3 py-2 w-full' type="text" name="title" required />
        </div>

        <div className="">
          <label className='block text-gray-700' htmlFor="">Description</label>
          <textarea className='border border-gray-300 rounded px-3 py-2 w-full' name="description" required />
        </div>

        <button className='bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors cursor-pointer w-full' type='submit'>Create Item</button>
      </Form>
    </div>
  )
}
