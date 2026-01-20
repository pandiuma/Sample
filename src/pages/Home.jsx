import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className="container">
            <h1>Payslip Generator</h1>
            <p>Create and download employee payslips as PDF.</p>

            <Link to="/payslip">
                <button className="btn">Generate Payslip</button>
            </Link>
        </div>
    );
};

export default Home;