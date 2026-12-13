
import ContactPage from "../pages/ContactPage";
import AboutPage from "../pages/AboutPage";
import HomePage from "../pages/HomePage";
import ProductDetail from "../pages/ProductDetail";
import ShopPage from "../pages/ShopPage";
import TeamPage from "../pages/TeamPage";
import SignupPage from "../pages/SignupPage";
import LoginPage from "../pages/LoginPage";
import ShoppingCartPage from "../pages/ShoppingCartPage";
import CreateOrderPage from "../pages/CreateOrderPage";
import OrderSuccessPage from "../pages/OrderSuccessPage";
import PreviousOrdersPage from "../pages/PreviousOrdersPage";

import ProtectedRoute from "../components/ProtectedRoute";
import { Switch, Route } from "react-router-dom";

function PageContent({ isAuthLoading }) {
    return (
        <Switch>

            <Route exact path="/">
                <HomePage />
            </Route>

            <Route exact path="/shop/:gender/:categoryName/:categoryId/:productNameSlug/:productId">
                <ProductDetail />
            </Route>

            <Route exact path="/shop/:gender/:categoryName/:categoryId">
                <ShopPage />
            </Route>

            <Route exact path="/shop">
                <ShopPage />
            </Route>

            <Route exact path="/cart">
                <ShoppingCartPage />
            </Route>

            <ProtectedRoute
                exact
                path="/order"
                isAuthLoading={isAuthLoading}
            >
                <CreateOrderPage />
            </ProtectedRoute>

            <ProtectedRoute
                exact
                path="/previous-orders"
                isAuthLoading={isAuthLoading}
            >
                <PreviousOrdersPage />
            </ProtectedRoute>

            <ProtectedRoute
                exact
                path="/order-success"
                isAuthLoading={isAuthLoading}
            >
                <OrderSuccessPage />
            </ProtectedRoute>

            <Route path="/contact">
                <ContactPage />
            </Route>

            <Route path="/team">
                <TeamPage />
            </Route>

            <Route path="/about">
                <AboutPage />
            </Route>

            <Route path="/signup">
                <SignupPage />
            </Route>

            <Route path="/login">
                <LoginPage />
            </Route>

        </Switch>
    );
}

export default PageContent;
