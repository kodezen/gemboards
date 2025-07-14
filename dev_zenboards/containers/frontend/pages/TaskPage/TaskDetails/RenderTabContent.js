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
import { Field, useFormikContext } from 'formik';

const commentOptions = [
  {
    label: __("Edit", "zenboards"),
    value: "edit"
  },
  {
    label: __("Reply", "zenboards"),
    value: "reply"
  },
  {
    label: __("Delete", "zenboards"),
    value: "delete"
  },
]

const RenderItem = ({ item }) => (
  <Flex gap="8px" width="100%" alignItems="start" key={item.id}>
    <AvatarRoot size="xs">
      <AvatarFallback name={item.name || item.author} />
      <AvatarImage src={item.avatar} />
    </AvatarRoot>
    <Flex flexDirection="column" gap="4px">

      <Flex direction="column" bg="gray.100" padding="8px" borderRadius="4px" gap="4px">
        <Flex gap="12px">
          <Text fontSize="1rem" fontWeight="600" color="#000">
            {__(item.name, "zenboards")}
          </Text>
          <Text fontSize="12px" fontWeight="400" color="#161A1D">
            {__(item.date, "zenboards")}
          </Text>
        </Flex>
        <Text fontSize="14px" fontWeight="400" color="#161A1D">
          {__(item.content, "zenboards")}
        </Text>
      </Flex>

      <Flex gap="12px" alignItems="center">
        {commentOptions.map((item, index) => (
          <Text key={index} fontSize="0.75rem" fontWeight="600" color="#161A1D" cursor={"pointer"}>
            {__(item.label, "zenboards")}
          </Text>
        ))}
      </Flex>
    </Flex>
  </Flex>
);

const RenderInput = ({ handleSubmit, cardData }) => (
  <Flex gap="8px" width="100%" alignItems="start">
    <AvatarRoot size="xs">
      <AvatarFallback name="John Wick" />
      <AvatarImage src="https://shorturl.at/8dfzr" />
    </AvatarRoot>
    <Flex flexDirection="column" gap="8px" alignItems="flex-end" width="100%">
      <Field
        name="comment"
        render={({ field, form: { setFieldValue, touched } }) => (
          <Textarea
            placeholder="write a comment..."
            {...field}
            onChange={(e) => setFieldValue("comment", e.target.value)}
            onBlur={(e) => {
              field.onBlur(e);
              if (!touched.task_id) {
                setFieldValue("task_id", cardData?.task_id);
                setFieldValue("column_id", cardData?.column_id);
                setFieldValue("board_id", cardData?.board_id);
              }
            }}
          />
        )}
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
  const { setFieldValue, handleSubmit, setSubmitting } = useFormikContext();

  const shouldRenderInput = isComment || (!isComment && !isActivity);

  return (
    <Flex flexDirection="column" gap={isActivity ? "12px" : "16px"} width="100%" alignItems="flex-start" onClick={(e) => e.stopPropagation()} maxH="270px" overflowY="auto">
      {shouldRenderInput && <RenderInput cardData={cardData} setFieldValue={setFieldValue} handleSubmit={handleSubmit} setSubmitting={setSubmitting} />}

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
