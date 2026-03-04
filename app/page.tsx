"use client"
import { useAuthStore } from '@/store/Auth.Store'
import React, { useEffect } from 'react'
import SignInSignUpForm from '@/components/signinsignupForm'
import { useRouter } from 'next/navigation';
export default function Home() {

  const {token} = useAuthStore();
  const router = useRouter();

  useEffect(()=>{
    if(token){
      router.push('./dashboard')
    }
  },[token,router])

  if(token){

  }

  return (
    <SignInSignUpForm />
  )
}
