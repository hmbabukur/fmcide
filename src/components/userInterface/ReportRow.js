import React from 'react';

function ReportRow({ label, value }) {
    return (
        <div className="grid grid-cols-2 mb-4 text-sm text-gray-700">
            <div>
                <span className="font-semibold">{label}:</span>
            </div>
            <div>
                <span>{value}</span>
            </div>
        </div>
    );
}

export default ReportRow;