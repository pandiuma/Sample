import { Page, Text, View, Document, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
    page: {
        padding: 30,
        fontSize: 12,
    },
    title: {
        fontSize: 18,
        marginBottom: 10,
        textAlign: "center",
    },
    section: {
        marginBottom: 10,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
});

const PayslipPDF = ({ employee }) => {
    const gross =
        Number(employee.basic) +
        Number(employee.hra) +
        Number(employee.allowance);

    const net = gross - Number(employee.deduction);

    return (
        <Document>
            <Page size="A4" style={styles.page}>
                <Text style={styles.title}>Employee Payslip</Text>

                <View style={styles.section}>
                    <Text>Name: {employee.name}</Text>
                    <Text>Employee ID: {employee.id}</Text>
                </View>

                <View style={styles.section}>
                    <View style={styles.row}>
                        <Text>Basic Salary</Text>
                        <Text>Rs.{employee.basic}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text>HRA</Text>
                        <Text>Rs.{employee.hra}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text>Allowance</Text>
                        <Text>Rs.{employee.allowance}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text>Gross Salary</Text>
                        <Text>Rs.{gross}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text>Deductions</Text>
                        <Text>Rs.{employee.deduction}</Text>
                    </View>
                    <View style={styles.row}>
                        <Text>Net Salary</Text>
                        <Text>Rs.{net}</Text>
                    </View>
                </View>
            </Page>
        </Document>
    );
};

export default PayslipPDF;