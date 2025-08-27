import React from 'react';
import { Table } from "@chakra-ui/react";

const ZBTable = ({
    caption,
    size = "md",
    variant = "line",
    striped = false,
    showColumnBorder = false,
    stickyHeader = false,
    textAlign = "left",
    interactive = false,
    data = { columns: [], rows: [], footers: [] },
    isHeaderHide = false,
    isBodyHide = false,
}) => {
    return (
        <Table.Root
            size={size}
            variant={variant}
            striped={striped}
            showColumnBorder={showColumnBorder}
            stickyHeader={stickyHeader}
            interactive={interactive}
        >
            {caption && <Table.Caption>{caption}</Table.Caption>}

            {data?.columns?.some(column => column.htmlWidth) && (
                <Table.ColumnGroup>
                    {data?.columns?.map((column, index) => (
                        <Table.Column key={index} htmlWidth={column.htmlWidth} />
                    ))}
                </Table.ColumnGroup>
            )}

            {!isHeaderHide && (
                <Table.Header>
                    <Table.Row>
                        {data?.columns.map((column, index) => (
                            <Table.ColumnHeader key={index} textAlign={column.textAlign || textAlign}>
                                {column.header}
                            </Table.ColumnHeader>
                        ))}
                    </Table.Row>
                </Table.Header>
            )}

            {!isBodyHide && (
                <Table.Body>
                    {data?.rows.map((row, rowIndex) => (
                        <Table.Row key={rowIndex}>
                            {data?.columns.map((column, colIndex) => (
                                <Table.Cell key={colIndex} textAlign={column.textAlign || textAlign}>
                                    {row[column.accessor]}
                                </Table.Cell>
                            ))}
                        </Table.Row>
                    ))}
                </Table.Body>
            )}

            {data?.footers?.length > 0 && (
                <Table.Footer>
                    <Table.Row>
                        {data?.footers.map((footer, index) => (
                            <Table.Cell key={index} textAlign={column.textAlign || textAlign}>
                                {footer}
                            </Table.Cell>
                        ))}
                    </Table.Row>
                </Table.Footer>
            )}
        </Table.Root>
    );
};

export default ZBTable;

/***
 * 
 *   const data = {
        columns: [
            { header: "Name", accessor: "name", },
            { header: "Number", accessor: "number" },
        ],
        rows: [
            { name: "ABC", number: 30 },
        ]
    };
 * 
 * **/ 