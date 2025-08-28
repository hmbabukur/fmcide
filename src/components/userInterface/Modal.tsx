import React, { ReactNode } from 'react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
}

function Modal({ isOpen, onClose, children }: ModalProps) {
    if (!isOpen) return null;

    return (
        <div onClick={onClose} className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-lg relative w-11/12 md:w-1/3">
                <button
                    onClick={onClose}
                    className="absolute top-5 right-8 font-semibold text-gray-600 text-3xl hover:text-red-500"
                >
                    &times;
                </button>
                {children}
            </div>
        </div>
    );
}

export default Modal;