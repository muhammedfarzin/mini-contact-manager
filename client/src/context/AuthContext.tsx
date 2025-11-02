import { createContext, useState, useEffect } from "react";
import api from "../api/apiService";
import toast from "react-hot-toast";
import { AxiosError } from "axios";

interface User {
  _id: string;
  name: string;
  email: string;
}

type LoginData = {
  email: string;
  password: string;
};

type RegisterData = LoginData & {
  name: string;
};

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (data: LoginData) => Promise<boolean>;
  register: (data: RegisterData) => Promise<boolean>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  isLoading: false,
  login: async () => false,
  register: async () => false,
  logout: () => {},
});

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (token) {
      setToken(token);
    }
    setIsLoading(false);
  }, []);

  const register = async (data: RegisterData): Promise<boolean> => {
    setIsLoading(true);
    try {
      const res = await api.post("/users/register", data);
      const { token, ...user } = res.data;

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
      setUser(user);
      setToken(token);
      toast.success("Registration successful!");
      setIsLoading(false);
      return true;
    } catch (error) {
      const err = error as AxiosError;
      toast.error(err.message);
      setIsLoading(false);
      return false;
    }
  };

  const login = async (data: LoginData): Promise<boolean> => {
    setIsLoading(true);
    try {
      const res = await api.post("/users/login", data);
      const { token, ...user } = res.data;

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
      setUser(user);
      setToken(token);
      toast.success("Login successful!");
      setIsLoading(false);
      return true;
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      toast.error(err.message);
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    setToken(null);
    toast.success("Logged out");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
