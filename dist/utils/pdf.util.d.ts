declare class PDFUtil {
    generatePayslip(payslip: any, employee: any, attendances?: any[]): Promise<string>;
    generateReceipt(payment: any): Promise<string>;
    private getPaymentMethodLabel;
    private getPaymentStatusLabel;
    private getContractTypeLabel;
}
declare const _default: PDFUtil;
export default _default;
//# sourceMappingURL=pdf.util.d.ts.map