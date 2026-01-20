import { useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import PayslipPDF from "./PayslipPDF";

const PayslipForm = () => {
    const [employee, setEmployee] = useState({
        name: "",
        id: "",
        basic: "",
        hra: "",
        allowance: "",
        deduction: "",
    });

    const handleChange = (e) => {
        setEmployee({ ...employee, [e.target.name]: e.target.value });
    };

    return (
        <div className="container">
            <h2>Payslip Generator</h2>

            <input name="name" placeholder="Employee Name" onChange={handleChange} />
            <input name="id" placeholder="Employee ID" onChange={handleChange} />
            <input name="basic" type="number" placeholder="Basic Salary" onChange={handleChange} />
            <input name="hra" type="number" placeholder="HRA" onChange={handleChange} />
            <input name="allowance" type="number" placeholder="Allowance" onChange={handleChange} />
            <input name="deduction" type="number" placeholder="Deductions" onChange={handleChange} />

            <PDFDownloadLink
                document={<PayslipPDF employee={employee} />}
                fileName="payslip.pdf"
            >
                {({ loading }) =>
                    loading ? (
                        <button className="btn">Preparing PDF...</button>
                    ) : (
                        <button className="btn">Download Payslip PDF</button>
                    )
                }
            </PDFDownloadLink>
        </div>
    );
};

export default PayslipForm;