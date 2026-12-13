
import { Route, Redirect } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedRoute({
    children,
    isAuthLoading,
    ...rest
}) {
    const user = useSelector((state) => state.client.user);

    return (
        <Route
            {...rest}
            render={({ location }) => {
                if (isAuthLoading) {
                    return (
                        <div className="flex min-h-[400px] items-center justify-center">
                            <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#23A6F0]"></div>
                        </div>
                    );
                }

                if (user?.email) {
                    return children;
                }

                return (
                    <Redirect
                        to={{
                            pathname: "/login",
                            state: {
                                from: location,
                            },
                        }}
                    />
                );
            }}
        />
    );
}

export default ProtectedRoute;
