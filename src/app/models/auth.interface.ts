export interface RegisterRequest {
    name: string;
    lastName: string;
    email: string;
    password: string;
}


export interface RegisterResponse{
    id: number;
    name: string;
    lastName: string;
    email: string;
    role: number;
    isActive: boolean;
}


export interface LoginRequest{
    email: string;
    password: string;
}


export interface AuthResponse{
    id: number;
    name: string;
    lastName: string;
    email: string;
    role: number;
    token: string;
}


export interface UserListItem{
    id: number;
    name: string;
    lastName: string;
    email: string;
    role: number;
}