import {z} from 'zod'
export const loginSchema = z.object({
    email: z.email({message:'Email invalide'}),
    password: z.string().min(6,{message: 'Mot de passe trop  court'}),
})

export const registerSchema = z.object({
     email: z.email({message:'Email invalide'}),
     name: z.string().min(6,{message: 'Nom trop  court'}).max(20,{message: 'Nom trop long'}),
     password: z.string().min(6,{message: 'Mot de passe trop  court'}).max(20,{message: 'Mot de passe trop long'}),
})

export const updateUserSchema = z.object({
     email: z.email({message:'Email invalide'}).optional(),
     name: z.string().min(6,{message: 'Nom trop  court'}).max(20,{message: 'Nom trop long'}).optional(),
})

export type loginFormData = z.infer <typeof loginSchema>
export type registerFormData= z.infer <typeof registerSchema>
export type updateuserFormData = z.infer <typeof updateUserSchema>