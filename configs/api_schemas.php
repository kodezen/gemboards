<?php

return [
    'board' => [
        '$schema' => 'http://json-schema.org/draft-04/schema#',
        'title'   => 'zenboard_board',
        'type'    => 'object',
        'properties' => [
            'board_id' => [
                'description' => __('Unique identifier for the board.', 'zenboards'),
                'type'        => 'integer',
                'context'     => ['view', 'edit'],
            ],
            'board_title' => [
                'description' => __('The title of the board.', 'zenboards'),
                'type'        => 'string',
                'context'     => ['view', 'edit'],
            ],
            'board_type' => [
                'description' => __('The type of the board.', 'zenboards'),
                'type'        => 'string',
                'context'     => ['view', 'edit'],
            ],
            'columns' => [
                'description' => __('List of columns for this board.', 'zenboards'),
                'type'        => 'array',
                'context'     => ['view'],
                'items' => [
                    'type'       => 'object',
                    'required'   => ['id', 'title', 'cards'],
                    'properties' => [
                        'id' => [
                            'description' => __('Column ID.', 'zenboards'),
                            'type'        => 'integer',
                        ],
                        'title' => [
                            'description' => __('Column title.', 'zenboards'),
                            'type'        => 'string',
                        ],
                        'cards' => [
                            'description' => __('Cards inside this column.', 'zenboards'),
                            'type'        => 'array',
                            'items' => [
                                'type'       => 'object',
                                'required'   => ['id', 'title', 'date_time', 'assignee'],
                                'properties' => [
                                    'id' => [
                                        'description' => __('Id Of the card', 'zenboards'),
                                        'type'        => 'integer',
                                    ],
                                    'title' => [
                                        'description' => __('Card title (task title).', 'zenboards'),
                                        'type'        => 'string',
                                    ],
                                    'date_time' => [
                                        'description' => __('Card schedule information.', 'zenboards'),
                                        'type'        => 'object',
                                        'properties'  => [
                                            'startDate' => [
                                                'type'        => 'string',
                                                'format'      => 'date',
                                                'description' => __('Start date (YYYY-MM-DD).', 'zenboards'),
                                            ],
                                            'endDate' => [
                                                'type'        => 'string',
                                                'format'      => 'date',
                                                'description' => __('End date (YYYY-MM-DD).', 'zenboards'),
                                            ],
                                            'time' => [
                                                'type'        => 'string',
                                                'description' => __('Time (e.g., 14:30).', 'zenboards'),
                                            ],
                                        ],
                                    ],
                                    'assignee' => [
                                        'description' => __('Assigned user display name.', 'zenboards'),
                                        'type'        => 'string',
                                    ],
                                ],
                            ],
                        ],
                    ],
                ],
            ],
        ],
    ]
];
