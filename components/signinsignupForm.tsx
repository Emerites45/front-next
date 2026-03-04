/* eslint-disable react-hooks/rules-of-hooks */
"use client "

import { loginSchema, registerSchema } from "@/schemas/authShema"
import { useAuthStore } from "@/store/Auth.Store"
import { LoginFormData, RegisterFormData } from "@/types/authTypes"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from 'next/navigation';
import { useState } from "react"
import { useForm } from "react-hook-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Loader2, Lock, Mail, User } from "lucide-react"
import { Input } from "./ui/input"
import { Button } from "./ui/button"



type formData = LoginFormData | RegisterFormData
export default function signinsignupForm() {
    const [isLogin,setIsLogin]= useState(false)
    const {login, register: registerUser, loading, error, cleanerror }  = useAuthStore();
    const router= useRouter()

    const form= useForm<formData>({
        resolver: zodResolver(isLogin ? loginSchema : registerSchema),
        defaultValues: {email:"", password:"", ...(isLogin ? {name:''}:{} )}
    })

    const onSubmit = async (data:formData) =>
        {
            try {
                if(isLogin){
                    await login(data as LoginFormData);
                }
                else {
                    await registerUser(data as RegisterFormData);
                }
                router.push('./dashboard')
            } catch (error) {
                
            }
        }

        const toogleMode = () =>{
            setIsLogin(!isLogin);
            cleanerror()
            form.reset({email:"", password:"", ...(isLogin ? {name:''}:{} )})

        }
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900  px-4">
    <div className="w-full max-w-md">
        <Card className="bg-slate-800/50 border-slate-700/50 ">
         <CardHeader className= 'pb-4'>
            <CardTitle className= 'text-white'>
            {isLogin ? 'Sign In' : 'Sign Up'}
            </CardTitle>

            <CardDescription className="text-slate-400">
                 {isLogin ? 'Inserer vos informations pour vous connecter' : 'Crée votre compte'}
            </CardDescription>
         </CardHeader>

         <CardContent>
            {
                error && (
                    <div className="mb-4 p-3 rounded-lg  bg-red-500/10 border-red-500/20  text-red-400 text-sm">
                           {error}
                    </div>
                )
            }

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                 {!isLogin && (
                    <div className="space-y-2">
                        <label htmlFor="name" className="text-slate-300">Nom</label>
                         <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"/>
                       
                            <Input
                            id="name"
                            type= "text"
                            placeholder="Entrer votre nom"
                            {...form.register('name' as keyof formData)}
                            className="pl-10 bg-slate-700/50 border-slate-700 text-white placeholder:text-slate-400"
                            
                            />
                         </div>
                         {(form.formState.errors as Record<string, {message?: string}>).name && (
                            <p className="text-red-400 text-sm">
                               {(form.formState.errors as Record<string, {message?: string}>).name?.message}
                            </p>
                         )}
                    </div>
                 )}

                   <div className="space-y-2">
                        <label htmlFor="email" className="text-slate-300">Email</label>
                         <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"/>
                       
                            <Input
                            id="email"
                            type= "email"
                            placeholder="Entrer votre mail"
                            {...form.register('email')}
                            className="pl-10 bg-slate-700/50 border-slate-700 text-white placeholder:text-slate-400"
                            
                            />
                         </div>
                         {(form.formState.errors.email && (
                            <p className="text-red-400 text-sm">
                               {(form.formState.errors.email?.message)}
                            </p>
                         ))}
                    </div>
 
    <div className="space-y-2">
                        <label htmlFor="password" className="text-slate-300">Mot de passe </label>
                         <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"/>
                       
                            <Input
                            id="password"
                            type= "password"
                            placeholder="Entrer votre mot de passe "
                            {...form.register('password')}
                            className="pl-10 bg-slate-700/50 border-slate-700 text-white placeholder:text-slate-400"
                            
                            />
                         </div>
                         {(form.formState.errors.password && (
                            <p className="text-red-400 text-sm">
                               {(form.formState.errors.password?.message)}
                            </p>
                         ))}
                    </div>

                    <Button type="submit" disabled={loading} className="w-full border-slate-700 bg-emerald-500 hover:bg-emerald-600 text-white">
                  {
                    isLogin ?(
                        <>
                        <Loader2 className= 'w-4 h-4 animate-spin'/>
                        {isLogin ? 'Connexion ... ' : 'Inscription'}
                        </>
                    ) : (
                        isLogin ? 'connexion...' : 'Inscription'
                    )
                  }
                    </Button>
                    
            </form>
             <div className="mt-6 pt-4 border-t border-slate-700/50 text-center">

             </div>
            <div className="mt-6 pt-4 border-t border-slate-700/50 text-center">
            <p className="text-slate-400">
                 {isLogin ? 'Vous avez déjà un compte ?' : 'Vous n\' avez pas de compte?'}
                 <button type="button" onClick= {toogleMode} className="text-emerald-500">
                    {isLogin ? 'Connexion ... ' : 'Inscription'}
                 </button>
            </p>

            </div>
         </CardContent>
        </Card>

    </div>
    </div>
  )
}
