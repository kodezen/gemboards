import React from 'react';
import { Badge, Box, Table, Text} from '@chakra-ui/react';
import { GrFlag } from "react-icons/gr";
import { __ } from '@wordpress/i18n';

const items = [
  { 
    id: 1, 
    name: __("Payment not showing in dash" , 'zenboards'), 
    end_Date: 'Nov 5, 2025' ,
    status:'to-do',
    priority:__('high' , 'zenboards'),
    bug: true
  },

  { id: 2, 
    name: "Academy LMS home page  UI design",
    end_Date: 'Nov 5, 2025' ,
    status:'done',
    priority:__('high' , 'zenboards'),
    bug: false
  },
  { id: 2, 
    name: "Academy LMS home page  UI design",
    end_Date: 'Nov 5, 2025' ,
    status:'done',
    priority:__('high' , 'zenboards'),
    bug: false
  },
  { id: 2, 
    name: "Academy LMS home page  UI design",
    end_Date: 'Nov 5, 2025' ,
    status:'done',
    priority:__('high' , 'zenboards'),
    bug: false
  },
  
  
]
const AssignedToMe = () => {
  return (
     <Table.Root variant='unstyled' border='1px solid var(--zenboards-border-color)'>
        <Table.Header>
           <Table.Row border='1px solid var(--zenboards-border-color)'>
                <Table.Cell 
                    colSpan={4} 
                    border='none' 
                    fontSize="1rem" 
                    fontWeight="500" 
                    color="var(--zenboards-font-black)"
                    >
                      {__('Assigned to me', 'zenboards')}
                </Table.Cell>
           </Table.Row>

           <Table.Row border='1px solid var(--zenboards-border-color)'>
                <Table.Cell 
                   fontSize="0.875rem" 
                   color="var(--zenboards-gray-color)" 
                   border="none"
                   >
                    {__('Name', 'zenboards')}
                </Table.Cell>

                <Table.Cell 
                  fontSize="0.875rem" 
                  color="var(--zenboards-gray-color)" 
                  border="none"
                  >
                   {__('End Date', 'zenboards')}
                </Table.Cell>

                <Table.Cell 
                  fontSize="0.875rem" 
                  color="var(--zenboards-gray-color)" 
                  border="none"
                  >
                   {__('Status', 'zenboards')}
                </Table.Cell>

                <Table.Cell 
                  fontSize="0.875rem" 
                  color="var(--zenboards-gray-color)" 
                  border="none"
                  width='15%'
                  textAlign='left'
                >
                  {__('Priority', 'zenboards')}
                </Table.Cell>
           </Table.Row>
        </Table.Header>

        <Table.Body borderInline='1px solid var(--zenboards-border-color)'>
            {
             items.map((item) => (
              <Table.Row 
                  key={item.id} 
                  background="transparent" 
                  borderBottom='1px solid var(--zenboards-border-color)' 
                  _even={{ bg: "transparent" }}
                  _hover={{ bg: "transparent" }}
                  >
                  <Table.Cell  
                    color='var(--zenboards-font-black)' 
                    fontSize="0.875rem" 
                    border='none'
                    display='flex'
                    gap='16px'
                    >
                      {item.name}
                      {
                        item.bug === true 
                        ?
                         <Badge 
                          colorPalette="red"
                          borderRadius='4px' 
                          border='1px solid var(--zenboards-border-color)' 
                          fontSize='0.75rem' 
                          size='md'
                          >
                            {__('Bugs' , 'zenboards')}
                         </Badge>
                         :
                          ''
                      }
                  </Table.Cell>
                  <Table.Cell  
                    color='var(--zenboards-font-black)' 
                    fontSize="0.875rem" 
                    border='none'
                    width='15%'
                    fontWeight='500'
                    >
                      {item.end_Date}
                  </Table.Cell>
                  <Table.Cell 
                    fontSize='0.75rem'
                    border='none'
                    fontWeight='500'
                    >
                      <Badge 
                        colorPalette={item.status === 'to-do' ? 'gray' : 'green'}  
                        size='md' 
                        fontSize='0.75rem'>
                        {
                           item.status === 'to-do' 
                           ? 
                           <span>{__('To Do' , 'zenboards')}</span> 
                           : 
                           <span>{__('Done' , 'zenboards')}</span>
                          }
                      </Badge>
                  </Table.Cell>
                  <Table.Cell 
                    border='none'
                    width='15%'
                    textAlign='center'
                    >
                      {
                       item.priority === 'high' 
                        ? 
                         <Box
                            color='#E2483D' 
                            display='flex' 
                            fontSize='0.75rem' 
                            fontWeight='500'
                            alignItems='center'
                            justifyContent='flex-start'
                            gap='5px'
                            >
                            <GrFlag size={15}/> {__('High' , 'zenboards')}
                         </Box>
                        :
                         <Text text>
                          {__('Low' , 'zenboards')}
                         </Text> 
                      }
                  </Table.Cell>
              </Table.Row>
            ))}
        </Table.Body>
     </Table.Root>

  );
};

export default AssignedToMe;