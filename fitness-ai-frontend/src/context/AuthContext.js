import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initAuth = async () => {
            const token = localStorage.getItem('accessToken');
            if (token) {
                try {

                    const response = await api.get('/profile/');
                    setUser(response.data);
                } catch (error) {

                    localStorage.removeItem('accessToken');
                    console.error("Invalid token, logging out.", error);
                }
            }
            setLoading(false);
        };
        initAuth();
    }, []);

    const login = async (userData) => {
        try {
            const response = await api.post('/login/', {
                username: userData.username,
                password: userData.password,
            });

            const { access } = response.data;
            localStorage.setItem('accessToken', access);


            const profileResponse = await api.get('/profile/');
            setUser(profileResponse.data);

            return { success: true };
        } catch (error) {
            console.error("Login failed:", error);
            return { success: false, error: "Invalid credentials" };
        }
    };

    const logout = () => {
        localStorage.removeItem('accessToken');
        setUser(null);
    };


    const value = { user, loading, login, logout };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};