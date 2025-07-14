import React from 'react';
import { __ } from '@wordpress/i18n';
import {
  AvatarFallback,
  AvatarImage,
  AvatarRoot,
  Button,
  Flex,
  Text,
  Textarea
} from '@chakra-ui/react';
import { useDispatch } from 'react-redux';
import { useFormikContext } from 'formik';

const RenderItem = ({ item }) => (
  <Flex gap="8px" width="100%" alignItems="center" key={item.id}>
    <AvatarRoot size="xs">
      <AvatarFallback name={item.author} />
      <AvatarImage src={item.avatar} />
    </AvatarRoot>
    <Flex flexDirection="column" gap="4px" bg="gray.100" borderRadius="4px" padding="8px">
      <Flex gap="8px">
        <Text fontSize="14px" fontWeight="600" color="#161A1D">
          {__(item.author, "zenboards")}
        </Text>
        <Text fontSize="12px" fontWeight="400" color="#454F59">
          {__(item.date_time, "zenboards")}
        </Text>
      </Flex>
      <Text fontSize="14px" fontWeight="400" color="#161A1D">
        {__(item.content, "zenboards")}
      </Text>
    </Flex>
  </Flex>
);

const RenderInput = ({ setFieldValue, handleSubmit, cardData }) => (
  <Flex gap="8px" width="100%" alignItems="start">
    <AvatarRoot size="xs">
      <AvatarFallback name="John Wick" />
      <AvatarImage src="https://shorturl.at/8dfzr" />
    </AvatarRoot>
    <Flex flexDirection="column" gap="8px" alignItems="flex-end" width="100%">
      <Textarea
        placeholder="write a comment..."
        name="comment"
        onBlur={(e) => {
          setFieldValue("comment", e.target.value);
          setFieldValue("task_id", cardData?.task_id);
          setFieldValue("column_id", cardData?.column_id);
          setFieldValue("board_id", cardData?.board_id);
        }}
      />
      <Flex gap="8px" alignItems="center">
        <Button size="xs" variant="solid" bg="var(--zenboards-primary-color)" onClick={handleSubmit}>
          {__("Comment", "zenboards")}
        </Button>
        <Button size="xs" variant="outline">
          {__("Cancel", "zenboards")}
        </Button>
      </Flex>
    </Flex>
  </Flex>
);

const RenderTabContent = ({
  data = [],
  isComment,
  isActivity,
  cardData
}) => {
  const { setFieldValue, handleSubmit } = useFormikContext();

  const shouldRenderInput = isComment || (!isComment && !isActivity);

  return (
    <Flex flexDirection="column" gap={isActivity ? "12px" : "16px"} width="100%" alignItems="flex-start" onClick={(e) => e.stopPropagation()}>
      {shouldRenderInput && <RenderInput cardData={cardData} setFieldValue={setFieldValue} handleSubmit={handleSubmit} />}

      {isActivity && <Text fontSize="14px" fontWeight="600">{__(`Activity history`, "zenboards")}</Text>}
      {isComment && <Text fontSize="14px" fontWeight="600">{__(`Comment ${data?.length}`, "zenboards")}</Text>}
      {!isComment && !isActivity && <Text fontSize="14px" fontWeight="600">{__(`All activities`, "zenboards")}</Text>}

      {data.map((item) => (
        <RenderItem key={item.id} item={item} />
      ))}
    </Flex>
  );
};

export default RenderTabContent;
