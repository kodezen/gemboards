import React from 'react';
import { Flex, Text, Box } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import BoxView from '@GemBoardsComponents/BoxView/BoxView';
import { Cell, Pie, PieChart, Tooltip, Legend } from 'recharts';
import { BsClipboard2Data } from 'react-icons/bs';

const COLORS_MAP = {
  "To Do": "var(--gemboards-border-color)",
  "In Progress": "var(--gemboards-primary-color)",
  "Done": "#22A06B",
};

const StatusOverview = ({ statusOverview }) => {
  const data = statusOverview?.map(item => ({
    name: item.title,
    value: parseInt(item.card_count, 10) || 0,
  })) || [];

  const total = data.reduce((sum, entry) => sum + (entry.value || 0), 0);

  const renderCenterLabel = () => {
    return (
      <text
        x="120"
        y="200"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        <tspan
          x={120}
          dy="-10"
          style={{ fontSize: '1.87rem', fontWeight: 'bold' }}
        >
          {total}
        </tspan>
        <tspan
          x={120}
          dy="30"
          style={{ fontSize: '1rem', fill: '#555' }}
        >
          {__('Total work items', 'gemboards')}
        </tspan>
      </text>
    );
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const color = COLORS_MAP[payload[0].name];
      return (
        <Box
          background="#FFF"
          border="1px solid #ddd"
          borderRadius="md"
          p={2}
          fontSize="0.75rem"
        >
          <Flex align="center" gap={2}>
            <Box
              w="12px"
              h="12px"
              borderRadius="50%"
              background={color}
            />
            <Text fontSize="0.75rem">{payload[0].name}</Text>
            <Text fontSize="0.875rem" fontWeight="bold">{payload[0].value}</Text>
          </Flex>
        </Box>
      );
    }
    return null;
  };

  const renderLegend = () => {
    return (
      <Box display="flex" flexDirection="column" gap={2} pl={4}>
        {data?.map((entry, index) => (
          <Flex key={`item-${index}`} align="center" gap={2}>
            <Box
              w="12px"
              h="12px"
              borderRadius="50%"
              background={COLORS_MAP[entry.name] || '#ccc'}
            />
            <Text fontSize="0.75rem">{entry.name}</Text>
            <Text fontSize="0.875rem" fontWeight='500'>{entry.value}</Text>
          </Flex>
        ))}
      </Box>
    );
  };

  return (
    <BoxView title={__("Status overview", "gemboards")} width="calc(50% - 8px)">
      {data?.length > 0 && total > 0 ? (
        <PieChart width={400} height={400}>
          <Pie
            data={data}
            cx={120}
            cy={200}
            innerRadius={80}
            outerRadius={100}
            fill="#8884d8"
            paddingAngle={0}
            dataKey="value"
            stroke="#fff"
            strokeWidth={0}
            isAnimationActive={false}
            startAngle={90}
            endAngle={-270}
            label={renderCenterLabel}
          >
            {data?.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS_MAP[entry.name] || '#ccc'}
              />
            ))}
          </Pie>

          <Tooltip content={<CustomTooltip />} />

          <Legend
            layout="vertical"
            verticalAlign="middle"
            align="right"
            content={renderLegend}
          />
        </PieChart>
      ) : (
        <Flex
          flexDirection='column'
          justifyContent='center'
          alignItems='center'
          padding='24px 16px'
          gap={4}
          height='100%'
        >
          <BsClipboard2Data size={30} />
          <Text fontWeight='600'>
            {__('Nothing to show yet', 'gemboards')}
          </Text>
          <Text
            textAlign='center'
            paddingInline={4}
            fontSize='0.875rem'
            color='var(--gemboards-gray-color)'
          >
            {__('No items have been opened. Open an item to view its status here.', 'gemboards')}
          </Text>
        </Flex>
      )}
    </BoxView>
  );
};

export default StatusOverview;

