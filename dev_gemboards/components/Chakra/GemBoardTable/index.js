import React from 'react';
import { Table } from "@chakra-ui/react";

const GemBoardTable = ({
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
    cellBorderInline = '',
    margin="",
    padding="",
    width="",
    cellPadding="",
}) => {
    return (
        <Table.Root
            size={size}
            variant={variant}
            striped={striped}
            showColumnBorder={showColumnBorder}
            stickyHeader={stickyHeader}
            interactive={interactive}
            margin={margin}
            padding={padding}
            width={width}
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
                            <Table.ColumnHeader key={index} textAlign={column.textAlign || textAlign} color={column.color || ''} fontWeight={column.fontWeight || ''} background={column.background || ''} borderInline={column.borderInline || ''} padding={column.padding || ''} textTransform={column.textTransform || ''}>
                                {column.header}
                            </Table.ColumnHeader>
                        ))}
                    </Table.Row>
                </Table.Header>
            )}

            {!isBodyHide && (
                <Table.Body>
                    {data?.rows.map((row, rowIndex) => (
                        <Table.Row key={rowIndex} _hover={{bg:"#F6F7F8"}}>
                            {data?.columns.map((column, colIndex) => (
                                <Table.Cell key={colIndex} padding="8px 0 8px 8px" textAlign={column.textAlign || textAlign} borderInline={cellBorderInline} padding={cellPadding} position={"relative"}>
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

export default GemBoardTable;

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