'use server'

import { auth, signIn, signOut } from '@/../auth'
import { client } from '@/sanity/lib/client'
import { revalidatePath } from 'next/cache'

export async function logout() {
  await signOut({ redirectTo: '/' })
}

export async function submitComment(postId: string, text: string) {
  const session = await auth()
  
  if (!session?.user) {
    throw new Error('You must be logged in to comment')
  }

  try {
    await client.create({
      _type: 'comment',
      post: {
        _type: 'reference',
        _ref: postId,
      },
      author: {
        _type: 'reference',
        _ref: session.user.id,
      },
      text,
      isApproved: true, // Auto-approve for demo, typically false
    })
    
    revalidatePath(`/blog/${postId}`)
    return { success: true }
  } catch (error) {
    console.error('Error submitting comment:', error)
    return { error: 'Failed to submit comment' }
  }
}

export async function loginWithGithub() {
  await signIn('github', { redirectTo: '/dashboard' })
}

export async function loginWithGoogle() {
  await signIn('google', { redirectTo: '/dashboard' })
}

import bcrypt from 'bcryptjs'

export async function registerWithCredentials(formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!name || !email || !password || password.length < 6) {
    return { error: 'Invalid input. Password must be at least 6 characters.' }
  }

  // Check if user exists
  const existingUser = await client.fetch(`*[_type == "user" && email == $email][0]`, { email })
  if (existingUser) {
    return { error: 'User already exists with this email.' }
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  try {
    await client.create({
      _type: 'user',
      name,
      email,
      password: hashedPassword,
      role: 'author', // Default role for new users
    })
  } catch (e) {
    console.error("Failed to create user:", e)
    return { error: 'Failed to create user.' }
  }

  await signIn('credentials', {
    email,
    password,
    redirectTo: '/dashboard',
  })
}

export async function loginWithCredentials(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  await signIn('credentials', {
    email,
    password,
    redirectTo: '/dashboard',
  })
}
