import { useKeycloak } from '@react-keycloak/web';
import React from 'react'

function AdminProtectedRoute({ children }: { children: React.ReactNode }) {
    const { keycloak } = useKeycloak();

    const isAuthenticated = keycloak?.authenticated;
    const hasAdminRole = keycloak?.hasResourceRole('admin_user');
    // if(!isAuthenticated || !hasAdminRole) {
    //     keycloak?.login({
    //         redirectUri: window.location.origin + '/admin'
    //     });
    //     return <div>Redirecting to login...</div>;
    // }
    return (isAuthenticated && hasAdminRole) ? children : "Redirecting to login...";
}

export default AdminProtectedRoute