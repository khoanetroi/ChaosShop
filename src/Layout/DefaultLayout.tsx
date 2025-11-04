import Header from "./PageLayout/Header";
import Footer from "./PageLayout/Footer";
import { Outlet } from "react-router-dom";

const DefaultLayout = () => {
    return (
        <div>
            <Header />
            <Outlet />
            <Footer />
        </div>
    );
};

export default DefaultLayout;
