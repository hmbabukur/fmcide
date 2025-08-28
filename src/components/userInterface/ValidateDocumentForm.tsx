import React from 'react';
import Button from './Button';
import FormHeader from './FormHeader';
import ReportRow from './ReportRow';
import FormFooter from './FormFooter';
import {modalDocumentData} from '../../data/listItemsData'

interface ValidateDocumentFormProps{
    onClose: () => void;
}
function ValidateDocumentForm({ onClose }: ValidateDocumentFormProps) {

    return (
        <div className="w-full flex flex-col">
            <FormHeader />

            <div className='px-10 py-6 mt-6'>
                <div className='shadow-xl px-10 py-4 mb-10'>
                    <h1 className='border-b-2 border-gray-100 text-lg font-bold py-2'>E-Signed Document Validation Report</h1>

                    <div className="my-8">
                        <ReportRow label="Document Title" value={modalDocumentData.title} />
                        <ReportRow label="Document ID" value={modalDocumentData.id} />
                        <ReportRow label="Signing Status" value={modalDocumentData.status} />
                        <ReportRow label="Date Signed" value={modalDocumentData.date} />
                        <ReportRow label="Signers" value={modalDocumentData.signers} />
                    </div>

                    <div className="flex justify-start mt-4">
                        <Button
                            text="Download"
                            variant="primary"
                        />
                    </div>
                </div>
            </div>

            <FormFooter />
        </div>
    );
}

export default ValidateDocumentForm;