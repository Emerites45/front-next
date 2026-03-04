export interface User{
    id: number;
    name: string;
    email: string;  
    role: 'Admin' | 'User';
    createdAt: string;
    updatedAt: string;
}

export interface AuthState {
    user: User | null;
    token: string | null;
    loading: boolean;
    error: string | null;
    login:(data:LoginFormData) => Promise<void>;
    register:(data:RegisterFormData) => Promise<void>;
    updtadUser:(data:UpdtateUserFormData) => Promise<void>;
    logout: () => void;
    cleanerror: () => void;
    setUser: (user: User) => void;

}

export interface UpdtateUserFormData {
    name?: string;
    email?: string;
}
export interface LoginFormData {
    email: string;
    password: string;
}   

export interface RegisterFormData {
    name: string;
    email: string;
    password: string;
}  

export interface AuthResponse{
    user: Omit<User,'password'>
    access_token: string;
}