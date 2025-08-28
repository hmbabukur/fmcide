export interface ListItem {
    text: string;
    href: string;
}

export const engageUsForms: ListItem[] = [
    { text: "Feedback Form", href: "#" },
    { text: "Complaint Form", href: "#" },
    { text: "Registration Form", href: "#" },
    { text: "Event Collaboration/Sponsorship Form", href: "#" },
];

export interface ModalDocumentData{
    title: string;
    id: string;
    status: string;
    date: string;
    signers: string;
}
export const modalDocumentData: ModalDocumentData = {
        title: "Sample Document",
        id: "GBB-1234-5678",
        status: "Signed",
        date: "May 12, 2023",
        signers: "Banjo Cole (Deputy Director)\n Deoka Adeshina (Permanent Secretary)\n Cole Palmer (Director General)\n Enzo Maresca (Assistant Director)",
    };