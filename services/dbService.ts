import { 
    AppDB, User, Metric, CostDataPoint, UsageDataPoint, Notification, 
    CostRecommendation, CloudResource, Invoice, SecurityEvent, ComplianceStatus 
} from '../types';

const DB_KEY = 'nimbusDB';

// --- SEED DATA (Used only for first-time initialization) ---
const getSeedData = (): AppDB => ({
    user: {
        name: 'Admin User',
        email: 'admin@nimbuscloud.com',
        avatarUrl: 'https://picsum.photos/id/237/100/100',
    },
    metrics: [
        { title: 'Total Cost', value: '$12,485.50', change: '+2.5%', changeType: 'increase', icon: 'DollarSignIcon' },
        { title: 'Avg. CPU Utilization', value: '68%', change: '-1.2%', changeType: 'decrease', icon: 'CpuIcon' },
        { title: 'Avg. Memory Usage', value: '76%', change: '+3.0%', changeType: 'increase', icon: 'MemoryStickIcon' },
        { title: 'Active Instances', value: '142', change: '+2', changeType: 'increase', icon: 'ServerIcon' },
    ],
    costData: [
        { name: 'AWS', cost: 4800 },
        { name: 'Azure', cost: 3900 },
        { name: 'GCP', cost: 3785 },
    ],
    usageData: [
        { name: 'Mon', 'CPU %': 65, 'Memory %': 70 },
        { name: 'Tue', 'CPU %': 72, 'Memory %': 75 },
        { name: 'Wed', 'CPU %': 70, 'Memory %': 78 },
        { name: 'Thu', 'CPU %': 68, 'Memory %': 76 },
        { name: 'Fri', 'CPU %': 75, 'Memory %': 80 },
        { name: 'Sat', 'CPU %': 55, 'Memory %': 65 },
        { name: 'Sun', 'CPU %': 58, 'Memory %': 68 },
    ],
    notifications: [
        { id: 1, type: 'critical', message: 'High severity vulnerability found in `prod-db-01`.', timestamp: '2m ago' },
        { id: 2, type: 'warning', message: 'Cost spike detected in GCP BigQuery project.', timestamp: '1h ago' },
        { id: 3, type: 'info', message: 'Rightsizing recommendation available for 3 AWS EC2 instances.', timestamp: '4h ago' },
        { id: 4, type: 'info', message: 'New policy `auto-shutdown-dev-vms` applied successfully.', timestamp: 'yesterday' },
    ],
    costRecommendations: [
        { id: 1, provider: 'AWS', resource: 'dev-db-clone-instance', recommendation: 'Shutdown Idle RDS Instance', potentialSavings: 95.50 },
        { id: 2, provider: 'Azure', resource: 'staging-web-vm-eastus', recommendation: 'Rightsize VM (Standard_D4s_v3 -> Standard_D2s_v3)', potentialSavings: 72.30 },
        { id: 3, provider: 'GCP', resource: 'temp-data-analysis-bucket', recommendation: 'Apply Lifecycle Policy (Delete after 30 days)', potentialSavings: 25.15 },
        { id: 4, provider: 'AWS', resource: 'prod-api-gateway-v2', recommendation: 'Upgrade EBS Volume (gp2 -> gp3)', potentialSavings: 45.80 },
        { id: 5, provider: 'GCP', resource: 'legacy-compute-instance-1', recommendation: 'Shutdown Idle Compute Instance', potentialSavings: 110.00 },
        { id: 6, provider: 'Azure', resource: 'unattached-disk-vol-01', recommendation: 'Delete Unattached Disk', potentialSavings: 15.00 },
    ],
    resources: [
        { id: 'i-01a2b3c4d5e6f7g8h', name: 'prod-web-server-01', type: 'EC2 t3.large', provider: 'AWS', region: 'us-east-1', status: 'running', costPerMonth: 120.50, tags: { 'Environment': 'Production', 'Team': 'Backend' }, createdAt: '2023-10-26T10:00:00Z' },
        { id: 'vm-9a8b7c6d-5e4f-3g2h-1i0j', name: 'staging-database-vm', type: 'Standard_D4s_v3', provider: 'Azure', region: 'East US', status: 'running', costPerMonth: 215.75, tags: { 'Project': 'Staging-Refresh', 'Owner': 'DevOps' }, createdAt: '2023-09-15T14:30:00Z' },
        { id: 'gce-instance-dev-01', name: 'dev-bastion-host', type: 'e2-medium', provider: 'GCP', region: 'us-central1-a', status: 'stopped', costPerMonth: 35.20, tags: { 'Purpose': 'Development' }, createdAt: '2023-11-01T09:00:00Z' },
        { id: 'i-09z8y7x6w5v4u3t2s', name: 'analytics-worker-spot', type: 'EC2 m5.xlarge', provider: 'AWS', region: 'eu-west-1', status: 'terminated', costPerMonth: 88.40, tags: { 'Service': 'Analytics', 'Type': 'Spot' }, createdAt: '2023-11-05T18:00:00Z' },
        { id: 'storage-acc-main-prod', name: 'prod-main-storage', type: 'StorageV2', provider: 'Azure', region: 'West Europe', status: 'available', costPerMonth: 55.90, tags: { 'Tier': 'Standard', 'Replication': 'GRS' }, createdAt: '2023-01-20T12:00:00Z' },
        { id: 'prod-main-db-cluster', name: 'prod-aurora-db', type: 'Aurora MySQL', provider: 'AWS', region: 'us-east-1', status: 'available', costPerMonth: 450.00, tags: { 'Environment': 'Production', 'Criticality': 'High' }, createdAt: '2022-08-01T00:00:00Z' },
    ],
    invoices: [
        { id: 'inv_2024_05', date: '2024-05-01', amount: 12150.25, status: 'Paid' },
        { id: 'inv_2024_04', date: '2024-04-01', amount: 11980.70, status: 'Paid' },
        { id: 'inv_2024_03', date: '2024-03-01', amount: 11500.00, status: 'Paid' },
        { id: 'inv_2024_02', date: '2024-02-01', amount: 10850.50, status: 'Paid' },
    ],
    securityEvents: [
        { id: 1, severity: 'High', description: 'Unusual login detected from unknown IP in `prod-web-server-01`.', timestamp: '2 hours ago' },
        { id: 2, severity: 'Medium', description: 'Port 22 (SSH) publicly exposed on `dev-bastion-host`.', timestamp: '1 day ago' },
        { id: 3, severity: 'Low', description: 'IAM user `test-user` has not rotated access keys in 90 days.', timestamp: '3 days ago' },
        { id: 4, severity: 'Critical', description: 'Potential malware detected on Azure VM `staging-database-vm`.', timestamp: '5 days ago' },
    ],
    complianceStatuses: [
        { id: 'soc2', standard: 'SOC 2 Type II', status: 'Compliant', lastChecked: '2024-05-15' },
        { id: 'hipaa', standard: 'HIPAA', status: 'Compliant', lastChecked: '2024-05-20' },
        { id: 'pci', standard: 'PCI DSS', status: 'In-Progress', lastChecked: '2024-05-28' },
        // FIX: Corrected typo from 'Non-compliant' to 'Non-Compliant' to match the type definition.
        { id: 'gdpr', standard: 'GDPR', status: 'Non-Compliant', lastChecked: '2024-04-10' },
    ]
});


// --- DB HELPER FUNCTIONS ---

const getDB = (): AppDB => {
    const dbString = localStorage.getItem(DB_KEY);
    // This is safe because initDB ensures the data exists and has a default structure.
    return JSON.parse(dbString!); 
};

const saveDB = (db: AppDB): void => {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
};

// --- PUBLIC API FOR DB SERVICE ---

/**
 * Initializes the database. If it doesn't exist in localStorage,
 * it seeds it with the initial mock data.
 */
export const initDB = (): void => {
    if (!localStorage.getItem(DB_KEY)) {
        console.log("Initializing database with seed data...");
        saveDB(getSeedData());
    }
};

/**
 * Retrieves all data from the database.
 */
export const getAllData = (): AppDB => {
    return getDB();
};

/**
 * Updates the user's profile information.
 */
export const updateUser = (updatedUser: Partial<User>): User => {
    const db = getDB();
    const newUser = { ...db.user, ...updatedUser };
    db.user = newUser;
    saveDB(db);
    return newUser;
};

/**
 * Updates the list of notifications.
 */
export const updateNotifications = (newNotifications: Notification[]): void => {
    const db = getDB();
    db.notifications = newNotifications;
    saveDB(db);
};

/**
 * Updates the list of cost recommendations.
 */
export const updateCostRecommendations = (newRecommendations: CostRecommendation[]): void => {
    const db = getDB();
    db.costRecommendations = newRecommendations;
    saveDB(db);
};
