import React from 'react';

function ListItem({ text, href }) {
    return (
        <li className="p-2 border border-gray-200 border-l-4 border-l-green-500 rounded-md hover:bg-gray-50 cursor-pointer">
            <a href={href} className="font-medium text-blue-400 underline ml-2">{text}</a>
        </li>
    );
}

export default ListItem;