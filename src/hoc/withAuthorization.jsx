import { AccessDenied } from "../components/AccessDenied";

export function withAuthorization(WrappedComponent, allowedRoles) {
  return function WithAuthorization(props) {
    const { currentUser = {} } = props;
    const userRoles = currentUser.roles || [];
    const hasAccess = allowedRoles.some(role => userRoles.includes(role));

    if (hasAccess) {
      return <WrappedComponent {...props}/>;
    }

    return <AccessDenied/>;
  };
}