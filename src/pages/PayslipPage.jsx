import PayslipForm from "../components/PayslipForm";
import { Link } from "react-router-dom";

const PayslipPage = () => {
    return (
        <>
            <Link to="/" className="back">← Back</Link>
            <PayslipForm />
        </>
    );
};

export default PayslipPage;