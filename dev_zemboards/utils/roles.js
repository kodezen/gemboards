import { useAuth } from '../Context/AuthContext';

export const ROLES = {
    ADMIN: 'admin',
    MODERATOR: 'moderator',
    USER: 'user',
};


const RequireRole = ({ role, children }) => {
    const { user } = useAuth();
    if (user?.role === role) {
        return children;
    }
    return null;
};
export default RequireRole;

export const RequireAnyRole = ({ roles, children }) => {
    const { user } = useAuth();
    return roles.includes(user?.role) ? children : null;
};


