'use client'
import LoginForm from "@/components/LoginForm";
import SignupForm from "@/components/SignupForm"
import { useState } from "react";



export default function Home() {
  const [mode,setMode]=useState<'login'|'signup'>('login')

  return (
    <section className="h-screen flex bg-[url(/bg/bg.jpg)] items-center justify-center text-shadow-zinc-700 text-shadow-2xs">
      {//mudar de login para signup somente mudando o state}
        mode === 'login'
        ? <LoginForm onClick={()=>setMode('signup')}/>
        : <SignupForm onClick={()=> setMode('login')}/>
      }
      
    </section>
  );
}