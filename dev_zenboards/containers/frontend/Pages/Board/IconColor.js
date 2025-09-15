import { useState } from 'react';
import { TbAlignBoxTopCenter } from "react-icons/tb";
import {
  Box,
  HStack,
  Popover,
  Circle,
  Portal,
  IconButton,
} from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';

const colors = [
  '#22A06B',
  '#6B38EC',
  '#388BFF',
  '#E2483D',
  '#CD519D',
  '#000',
  '#EA580C',
  '#E2B203',
  '#0891B2',
  '#E0E4E8',
];



const IconColor = () => {
  const [ bgColor, setBgColor ] = useState( '#388BFF' );

  return (
    <Popover.Root
      positioning={ {
        placement: 'bottom-start',
      } }
    >
      <Popover.Trigger asChild>
        <IconButton
          size="sm"
          variant="plain"
          borderRadius=" 4px"
          padding="2px 8px"
          border={'1px solid var(--zenboards-border-color)'}
        >
          <TbAlignBoxTopCenter  color={ bgColor } size={20}/>
        </IconButton>
      </Popover.Trigger>
      <Portal>
        <Popover.Positioner>
          <Popover.Content style={{ zIndex: 9999 }} spaceY="20px">
            <Popover.Arrow />
            <Popover.Body>
              <Popover.Title fontWeight="medium" color="#586774">
                {__( 'Color', 'zenboards' )}
              </Popover.Title>

              <HStack
                spacing={2}
                paddingBlock={'16px'}
                wrap="wrap"
              >
                { colors.map( ( color, index ) => (
                  <Box
                    key={ index }
                    p="2px"
                    borderRadius="full"
                    tabIndex={0}
                    bg={bgColor === color ? color : 'transparent'}
                  >
                    <Circle
                      key={ index }
                      size="20px"
                      bg={ color || '#6B38EC' }
                      cursor="pointer"
                      display={ 'absolute' }
                      border="2px solid #FFFF"
                      onClick={ () =>
                        setBgColor( color )
                      }
                    />
                  </Box>
                ) ) }
              </HStack>
            </Popover.Body>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  );
};

export default IconColor;
