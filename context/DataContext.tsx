import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { 
    Metric, CostDataPoint, UsageDataPoint, Notification, CostRecommendation, 
    CloudResource, User, View, Invoice, SecurityEvent, ComplianceStatus 
} from '../types';
import * as db from '../services/dbService';

// --- CONTEXT DEFINITION ---

interface AppDataContextType {
    metrics: Metric[];
    costData: CostDataPoint[];
    usageData: UsageDataPoint[];
    notifications: Notification[];
    costRecommendations: CostRecommendation[];
    resources: CloudResource[];
    invoices: Invoice[];
    securityEvents: SecurityEvent[];
    complianceStatuses: ComplianceStatus[];
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, pass: string) => void;
    logout: () => void;
    activeView: View;
    setActiveView: (view: View) => void;
    // Data modification functions
    updateUser: (updatedUser: Partial<User>) => void;
    dismissNotification: (id: number) => void;
    dismissRecommendation: (id: number) => void;
}

const AppDataContext = createContext<AppDataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    // --- STATE INITIALIZATION ---
    // All state is initialized empty and then loaded from the DB service.
    const [metrics, setMetrics] = useState<Metric[]>([]);
    const [costData, setCostData] = useState<CostDataPoint[]>([]);
    const [usageData, setUsageData] = useState<UsageDataPoint[]>([]);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [costRecommendations, setCostRecommendations] = useState<CostRecommendation[]>([]);
    const [resources, setResources] = useState<CloudResource[]>([]);
    const [invoices, setInvoices] = useState<Invoice[]>([]);
    const [securityEvents, setSecurityEvents] = useState<SecurityEvent[]>([]);
    const [complianceStatuses, setComplianceStatuses] = useState<ComplianceStatus[]>([]);
    
    const [user, setUser] = useState<User | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [activeView, setActiveView] = useState<View>('landing');
    const [searchTerm, setSearchTerm] = useState('');

    // --- DATA LOADING ---
    useEffect(() => {
        db.initDB(); // Ensure DB is seeded on first load
        const allData = db.getAllData();
        setMetrics(allData.metrics);
        setCostData(allData.costData);
        setUsageData(allData.usageData);
        setNotifications(allData.notifications);
        setCostRecommendations(allData.costRecommendations);
        setResources(allData.resources);
        setInvoices(allData.invoices);
        setSecurityEvents(allData.securityEvents);
        setComplianceStatuses(allData.complianceStatuses);
    }, []);

    // --- AUTH FUNCTIONS ---
    const login = (email: string, pass: string) => {
        console.log(`Attempting login with ${email}/${pass}`);
        const allData = db.getAllData();
        setIsAuthenticated(true);
        setUser(allData.user); // Load user from our DB
        setActiveView('dashboard');
    };

    const logout = () => {
        setIsAuthenticated(false);
        setUser(null);
        setActiveView('landing');
    };

    // --- DATA MODIFICATION FUNCTIONS ---
    const updateUserHandler = useCallback((updatedUser: Partial<User>) => {
        const newUser = db.updateUser(updatedUser);
        setUser(newUser);
    }, []);

    const dismissNotificationHandler = useCallback((id: number) => {
        const newNotifications = notifications.filter(n => n.id !== id);
        setNotifications(newNotifications);
        db.updateNotifications(newNotifications);
    }, [notifications]);

    const dismissRecommendationHandler = useCallback((id: number) => {
        const newRecommendations = costRecommendations.filter(r => r.id !== id);
        setCostRecommendations(newRecommendations);
        db.updateCostRecommendations(newRecommendations);
    }, [costRecommendations]);


    const value = {
        metrics,
        costData,
        usageData,
        notifications,
        costRecommendations,
        resources,
        invoices,
        securityEvents,
        complianceStatuses,
        searchTerm,
        setSearchTerm,
        user,
        isAuthenticated,
        login,
        logout,
        activeView,
        setActiveView,
        updateUser: updateUserHandler,
        dismissNotification: dismissNotificationHandler,
        dismissRecommendation: dismissRecommendationHandler,
    };

    return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
};

export const useData = (): AppDataContextType => {
    const context = useContext(AppDataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};