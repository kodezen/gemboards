import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { fontBold } from '../../../../../../../assets/scss/chakra';
import { Flex, Icon, Input, Text } from '@chakra-ui/react';
import { MdOutlineNumbers } from 'react-icons/md';
import { useDispatch } from 'react-redux';
import { updateCard } from '@GemBoardsRedux/slices/BoardSlice/cards/cards';
import { useFormikContext } from 'formik';

const SprintPoint = ({cardData, setColumns,}) => {
    const dispatch = useDispatch();
    const { setFieldValue } = useFormikContext();
    const [storyPoint, setStoryPoint] = useState(cardData?.story_point ?? '');
    useEffect(() => setStoryPoint(cardData?.story_point ?? ''), [cardData?.story_point]);

    return (
        <Flex alignItems="center" p="6px 0">
            <Flex gap={2} alignItems="center" minW="140px">
                <Icon boxSize="16px"><MdOutlineNumbers /></Icon>
                <Text {...fontBold}>
                    {__('Point', 'gemboards')}
                </Text>
            </Flex>

            <Input
                type="number"
                min={0}
                color="var(--gemboards-font-black) !important"
                borderColor="transparent"
                outline="transparent"
                _active="transparent"
                _focus={{ borderColor: "transparent" }}
                p={0}
                height="auto"
                placeholder={__('0', 'gemboards')}
                value={storyPoint}
                onChange={(e) => setStoryPoint(e.target.value)}
                onBlur={() => {
                    const val = storyPoint === '' ? 0 : Number(storyPoint);
                    if (Number(cardData?.story_point || 0) === val) return;

                    if (typeof setColumns === 'function') {
                        setColumns(prev =>
                            prev.map(item => ({
                                ...item,
                                cards: (item.cards || []).map(c => Number(c.id) === Number(cardData.id) ? { ...c, story_point: val } : c)
                            }))
                        );
                    }

                    dispatch(updateCard({ ...cardData, story_point: val })).then(() => {
                        if (typeof setFieldValue === 'function') setFieldValue('story_point', val);
                    });
                }}
            />
        </Flex>
    );
};

export default SprintPoint;
