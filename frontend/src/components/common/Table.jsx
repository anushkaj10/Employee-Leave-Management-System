import { Table as BsTable } from 'react-bootstrap';

import Loader from './Loader';

// Reusable responsive table driven by columns and data props
const Table = ({
    columns = [],
    data = [],
    loading = false,
    emptyMessage = 'No records found.',
    keyField = 'id'
}) => {

    if (loading) {
        return <Loader text="Loading records..." />;
    }

    if (data.length === 0) {
        return (
            <div className="text-center py-5 px-3 text-muted">
                <p className="mb-0">{emptyMessage}</p>
            </div>
        );
    }

    return (
        <BsTable responsive hover className="corporate-table mb-0">
            <thead>
                <tr>
                    {columns.map((column) => (
                        <th key={column.key}>{column.label}</th>
                    ))}
                </tr>
            </thead>

            <tbody>
                {data.map((row, rowIndex) => (
                    <tr key={row[keyField] ?? rowIndex}>
                        {columns.map((column) => (
                            <td key={column.key}>
                                {column.render ? column.render(row) : row[column.key]}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </BsTable>
    );
};

export default Table;
