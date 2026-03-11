import { createContext, useContext, useEffect, useState, useRef } from "react";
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
    initialLoadComplete: boolean;
    logout: () => void;
    refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    permissions: [],
    loading: true,
    initialLoadComplete: false,
    logout: () => { },
    refreshProfile: async () => { },
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [permissions, setPermissions] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [initialLoadComplete, setInitialLoadComplete] = useState(false);
    const isMounted = useRef(true);
    const hasFetched = useRef(false);

    useEffect(() => {
        isMounted.current = true;
        return () => {
            isMounted.current = false;
        };
    }, []);

    const logout = () => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("userId");
        setUser(null);
        setPermissions([]);
        window.location.href = "/";
    };

    const fetchProfile = async (isInitialLoad = true) => {
        const accessToken = localStorage.getItem("access_token");

        // Don't fetch if no token
        if (!accessToken) {
            if (isMounted.current) {
                setLoading(false);
                setInitialLoadComplete(true);
            }
            return;
        }

        // Prevent duplicate fetches during initial load
        if (isInitialLoad && hasFetched.current) {
            return;
        }

        if (isInitialLoad) {
            hasFetched.current = true;
        } else {
            // Don't show loading state for refreshes after initial load
            // Keep the current user data visible while refreshing in background
        }

        try {
            await getApi<UserProfile>(endPoints.getProfile, {
                setLoading: isInitialLoad ? setLoading : () => { }, // Only set loading on initial load
                useAuth: true,
                errorMsg: "Failed to Fetch user profile!",
                additionalFunctions: [
                    (res) => {
                        if (isMounted.current) {
                            setUser(res);
                            setPermissions(res.role.permissions.map(p => p.name));
                            // Store userId for AlertContext and other services
                            localStorage.setItem("userId", String(res.id));
                            if (isInitialLoad) {
                                setInitialLoadComplete(true);
                            }
                        }
                    }
                ],
            });
        } catch (error) {
            console.error("Error fetching profile:", error);
        } finally {
            if (isInitialLoad && isMounted.current) {
                setLoading(false);
                setInitialLoadComplete(true);
            }
        }
    };

    const refreshProfile = async () => {
        await fetchProfile(false);
    };

    useEffect(() => {
        fetchProfile(true);
        
        // Optional: Listen for storage events to sync tabs
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === 'access_token') {
                fetchProfile(false);
            }
        };
        
        window.addEventListener('storage', handleStorageChange);
        
        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    return (
        <AuthContext.Provider value={{ 
            user, 
            permissions, 
            loading: loading && !initialLoadComplete, // Only show loading during initial app load
            initialLoadComplete,
            logout,
            refreshProfile 
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);