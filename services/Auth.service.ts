import { AuthResponse, LoginFormData, UpdtateUserFormData, User } from "@/types/authTypes";

const API_URL= process.env.NEXT_PUBLIC_API_URL 
export const AuthService = {
    async login(data:LoginFormData):Promise<AuthResponse>{
        const response = await fetch(`${API_URL}/auth/login`,{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body: JSON.stringify(data)
        });
        const result = await response.json();

        if(!response.ok){
            throw new Error(result.message || 'Login failed');
        }   
        return result;
    },

     async register(data:LoginFormData):Promise<AuthResponse>{
        const response = await fetch(`${API_URL}/auth/register`,{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body: JSON.stringify(data)
        });
        const result = await response.json();
        if(!response.ok){
            throw new Error(result.message || 'Registration failed');
        }   
        return result;
    },
     async updateUser(id:number, data: UpdtateUserFormData):Promise<User>{
        const response = await fetch(`${API_URL}/users/${id}`,{
            method:'PATCH',
            headers:{'Content-Type':'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`},  
            
            body: JSON.stringify(data)
        });
        const result = await response.json();
        if(!response.ok){
            throw new Error(result.message || 'Update failed');
        }   
        return result;
    },

    async getProfile(id:number):Promise<User>{      
        const response = await fetch(`${API_URL}/users/${id}`,{
            method:'GET',
            headers:{'Content-Type':'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`},  
            
        });
        const result = await response.json();
        if(!response.ok){
            throw new Error(result.message || 'Profile fetch failed');
        }   
        return result.user;
    }
}