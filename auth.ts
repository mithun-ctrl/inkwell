import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import GitHub from 'next-auth/providers/github'
import Google from 'next-auth/providers/google'
import { authConfig } from './auth.config'
import { z } from 'zod'
import bcrypt from 'bcryptjs'
import { client } from '@/sanity/lib/client'
import { userByEmailQuery } from '@/sanity/lib/queries'

export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  providers: [
    GitHub({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
    Google({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
    }),
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials)

        if (parsedCredentials.success) {
          const { email, password } = parsedCredentials.data
          const user = await client.fetch(userByEmailQuery, { email })
          if (!user) return null

          const passwordsMatch = await bcrypt.compare(password, user.password)
          if (passwordsMatch) {
            return {
              id: user._id,
              name: user.name,
              email: user.email,
              image: user.image,
              role: user.role,
            }
          }
        }
        console.log('Invalid credentials')
        return null
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    async signIn({ user, account, profile }) {
      if (account?.provider === 'google' || account?.provider === 'github') {
        if (!user.email) return false
        
        try {
          // Check if user exists in Sanity
          const existingUser = await client.fetch(`*[_type == "user" && email == $email][0]`, { email: user.email })
          
          if (!existingUser) {
            // Create user in Sanity
            const newUser = await client.create({
              _type: 'user',
              name: user.name || 'Anonymous',
              email: user.email,
              role: 'author'
            })
            // Attach the Sanity ID to the session user object
            user.id = newUser._id
          } else {
            user.id = existingUser._id
            user.role = existingUser.role
          }
        } catch (error) {
          console.error('Error syncing OAuth user to Sanity:', error)
          return false
        }
      }
      return true
    },
    async jwt({ token, user }) {
      // First run the original jwt callback from authConfig
      if (authConfig.callbacks?.jwt) {
        token = await (authConfig.callbacks.jwt as any)({ token, user })
      }
      
      // Override the subject (id) with the Sanity user ID we attached
      if (user?.id) {
        token.sub = user.id
      }
      return token
    }
  }
})
