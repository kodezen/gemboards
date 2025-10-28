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
import { useState } from 'react';


const RenderItem = ({ 
  item,
  isComment,
  cardData,
}) => {
  const [editComment, setEditComment] = useState({
    id: null,
    content: ''
  })

  const {values, setFieldValue, handleSubmit, setSubmitting } = useFormikContext();
  const commentOptions = [
    {
      label: editComment ?.id ? __("Update", "zenboards") : __("Edit", "zenboards"), 
      value: "edit",
      onClick: () => {
        if(editComment?.id) {
          handleSubmit();
          setEditComment({
            id: null,
            content: ''
          })
          setSubmitting(false);
        } else {
          setEditComment({
            id: item.id,
            content: item.content
          })
        }
      }
    },
    // {
    //   label: __("Reply", "zenboards"),
    //   value: "reply"
    // },
    {
      label: __("Delete", "zenboards"),
      value: "delete"
    },
  ]

  return (
    <Flex gap="8px" width="100%" alignItems="start" key={item.id}>
      <AvatarRoot size="xs">
        <AvatarFallback name={item.name || item.author} />
        <AvatarImage src={item.avatar} />
      </AvatarRoot>
      <Flex flexDirection="column" gap="4px" w={'100%'}>

        <Flex direction="column" bg="gray.100" padding="8px" borderRadius="4px" gap="4px">
          <Flex gap="12px">
            <Text fontSize="1rem" fontWeight="600" color="#000">
              {__(item.name, "zenboards")}
            </Text>
            <Text fontSize="12px" fontWeight="400" color="#161A1D">
              {__(item.date, "zenboards")}
            </Text>
          </Flex>
          {editComment?.id ? (
            <Textarea
              bg={'white'}
              border={'1px solid var(--zenboards-border-color)'}
              outline={'none'}
              placeholder="write a comment..."
              value={editComment.content}
              onChange={(e) => {
                const updatedContent = e.target.value;
                const updatedComment = values.comments.map((comment) =>
                  comment.id === editComment.id ? { ...comment, content: updatedContent } : comment
                );
                setEditComment((prev) => ({ ...prev, content: updatedContent }));
                setFieldValue("comments", updatedComment);
                setFieldValue("task_id", values?.task_id);
                setFieldValue("column_id", values?.column_id);
                setFieldValue("board_id", values?.board_id);
              }}
            />
          ) : (
            <Text fontSize="14px" fontWeight="400" color="#161A1D">
              {__(item.content, "zenboards")}
            </Text>
          )}
        </Flex>

        <Flex gap="12px" alignItems="center">
          {commentOptions.map((item, index) => (
            <Button 
              key={index} 
              bg={'transparent'} 
              border={'none'} 
              fontSize="0.75rem" 
              fontWeight="600" 
              color="#161A1D" 
              cursor={"pointer"} 
              onClick={item.onClick}
              padding={'4px'}
              height={'20px'}
            >
              {__(item.label, "zenboards")}
            </Button>
          ))}
        </Flex>
      </Flex>
    </Flex>
  )
};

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
            bg={'white'}
            border={'1px solid var(--zenboards-border-color)'}
            outline={'none'}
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
    <Flex flexDirection="column" gap={isActivity ? "12px" : "16px"} width="100%" alignItems="flex-start" onClick={(e) => e.stopPropagation()} mt={4}>
      {shouldRenderInput && <RenderInput cardData={cardData} setFieldValue={setFieldValue} handleSubmit={handleSubmit} setSubmitting={setSubmitting} />}

      {isActivity && <Text fontSize="14px" fontWeight="600">{__(`Activity history`, "zenboards")}</Text>}
      {isComment && <Text fontSize="14px" fontWeight="600">{__(`Comment ${data?.length}`, "zenboards")}</Text>}
      {!isComment && !isActivity && <Text fontSize="14px" fontWeight="600">{__(`All activities`, "zenboards")}</Text>}

      {data.map((item) => (
        <RenderItem 
          key={item.id} 
          item={item} 
          isComment={isComment} 
          cardData={cardData} 
          setFieldValue={setFieldValue} 
          handleSubmit={handleSubmit} 
          setSubmitting={setSubmitting}
        />
      ))}
    </Flex>
  );
};

export default RenderTabContent;
