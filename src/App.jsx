
import "./App.css";
import Header from "./layout/Header";
import PageContent from "./layout/PageContent";
import Footer from "./layout/Footer";

import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { verifyUser } from "./store/actions/clientActions";
import { fetchCategories } from "./store/actions/productActions";

function App() {
    const dispatch = useDispatch();

    const [isAuthLoading, setIsAuthLoading] = useState(true);

    useEffect(() => {
        const initializeAuth = async () => {
            try {
                await dispatch(verifyUser());
            } finally {
                setIsAuthLoading(false);
            }
        };

        initializeAuth();
        dispatch(fetchCategories());

    }, [dispatch]);

    return (
        <>
            <Header />
            <PageContent isAuthLoading={isAuthLoading} />
            <Footer />
        </>
    );
}

export default App;
