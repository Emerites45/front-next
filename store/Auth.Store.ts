import { AuthService } from "@/services/Auth.service";
import { AuthState, LoginFormData, RegisterFormData, UpdtateUserFormData, User } from "@/types/authTypes";
import { error } from "console";
import { create } from "zustand";
import { persist } from "zustand/middleware";


export const useAuthStore = create<AuthState>()(persist(
    (set,get) => ({
    user: null,
    token: null, 
    loading:false,
    error:null,
    login: async (data: LoginFormData) => {
        set({loading:true, error:null});
        try {
            const result =  await AuthService.login(data)
            localStorage.setItem('token',result.access_token)
            set({
                user: result.user as User,
                token: result.access_token,
                loading: false

            })
            
        } catch (error) {
            set({loading:false, error:error instanceof Error ? error.message : 'Login failed'});
        }
    },
    register : async (data: RegisterFormData) => {
        set({loading:true, error:null});
        try {
            const result =  await AuthService.register(data)
            localStorage.setItem('token',result.access_token)
            set({
                user: result.user as User,
                token: result.access_token,
                loading: false

            })
            
        } catch (error) {
            set({loading:false, error:error instanceof Error ? error.message : 'Register failed'});
             throw error;
     };
   },

   logout: ()=> {
       localStorage.removeItem('token')
       set({
                user: null,
                token: null,
                loading: false,
                error:  null

            })
   },

   updtadUser: async(data: UpdtateUserFormData) => {
    const {user} = get()
    
    if(!user){
        throw new Error('Utilisatuer non trouvé')
    }
    set({loading:true,error:null})
    try{
      const result =  await AuthService.updateUser(user.id,data)
      set({
                user: result as User,
                loading: false

            })
    }
    catch (error) {
            set({loading:false, error:error instanceof Error ? error.message : 'Une erreur est survenue'});
             throw error;
     };
   },

   cleanerror: ()=>set({error:null}),
   setUser: (user: User) =>set({user}),
   }),
   
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, token: state.token })
    }
   ))
