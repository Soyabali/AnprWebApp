import { createContext, useContext, useEffect, useState } from "react";
import { getApi } from "../../Repository/Api";
import endPoints from "../../Repository/apiConfig";

interface Permission {
    id: number;
    name: string;
}

interface UserProfile {
    id: number;
    username: string;
    role: {
        id: number;
        name: string;
        permissions: Permission[];
    };
}

interface AuthContextType {
    user: UserProfile | null;
    permissions: string[];
    loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    permissions: [],
    loading: true,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [permissions, setPermissions] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);



    const fetchProfile = async () => {
        await getApi<UserProfile>(endPoints.getProfile, {
            setLoading,
            useAuth: true,
            errorMsg: "Failed to Fetch user profile!",
            additionalFunctions: [
                (res) => {
                    setUser(res);
                    setPermissions(res.role.permissions.map(p => p.name));
                }
            ],
        });
        setLoading(false);
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    return (
        <AuthContext.Provider value={{ user, permissions, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
