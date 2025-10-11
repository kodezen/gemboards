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
            'project_id' => [
                'description' => __('Unique identifier for the project.', 'zenboards'),
                'type'        => 'integer',
                'context'     => ['view', 'edit'],
            ],
            'folder_id' => [
                'description' => __('Unique identifier for the folder.', 'zenboards'),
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
            'board_slug' => [
                'description' => __('The slug of the board.', 'zenboards'),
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
                        'board_id' => [
                            'description' => __('Unique identifier for the board.', 'zenboards'),
                            'type'        => 'integer',
                        ],
                        'sort_order' => [
                            'description' => __('Column position in the board.', 'zenboards'),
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
                                        'description' => __('ID of the card.', 'zenboards'),
                                        'type'        => 'integer',
                                    ],
                                    'task_id' => [
                                        'description' => __('ID of the task.', 'zenboards'),
                                        'type'        => 'integer',
                                    ],
                                    'column_id' => [
                                        'description' => __('Column ID.', 'zenboards'),
                                        'type'        => 'integer',
                                    ],
                                    'board_id' => [
                                        'description' => __('Unique identifier for the board.', 'zenboards'),
                                        'type'        => 'integer',
                                    ],
                                    'title' => [
                                        'description' => __('Card title (task title).', 'zenboards'),
                                        'type'        => 'string',
                                    ],
                                    'sort_order' => [
                                        'description' => __('Card position in the column.', 'zenboards'),
                                        'type'        => 'integer',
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
                                        'description' => __('List of assigned users.', 'zenboards'),
                                        'type'        => 'array',
                                        'items'       => [
                                            'type'       => 'object',
                                            'properties' => [
                                                'id' => [
                                                    'type'        => 'integer',
                                                    'description' => __('User ID.', 'zenboards'),
                                                ],
                                                'name' => [
                                                    'type'        => 'string',
                                                    'description' => __('User display name.', 'zenboards'),
                                                ],
                                            ],
                                        ],
                                    ],
                                    'description' => [
                                        'type' => 'string',
                                        'description' => __('Full description of the task.', 'zenboards'),
                                    ],
                                    'description_rendered' => [
                                        'type' => 'string',
                                        'description' => __('Full rendered description of the task.', 'zenboards'),
                                    ],
                                    'comments' => [
                                        'type' => 'array',
                                        'items' => [
                                            'type' => 'object',
                                            'properties' => [
                                                'id' => ['type' => 'integer'],
                                                'user_id' => ['type' => 'integer'],
                                                'content' => ['type' => 'string'],
                                                'date' => ['type' => 'datetime'],
                                                'avatar' => ['type' => 'string'],
                                                'name' => ['type' => 'string'],
                                            ],
                                        ],
                                    ],
                                    'activity' => [
                                        'type' => 'array',
                                        'items' => [
                                            'type' => 'object',
                                            'properties' => [
                                                'id' => ['type' => 'integer'],
                                                'content' => ['type' => 'string'],
                                                'date_time' => ['type' => 'string'],
                                                'author' => ['type' => 'string'],
                                                'avatar' => ['type' => 'string'],
                                            ],
                                        ],
                                    ],
                                    'priority' => [
                                        'type' => 'array',
                                        'items' => [
                                            'type' => 'object',
                                            'properties' => [
                                                'id' => ['type' => 'integer'],
                                                'name' => ['type' => 'string'],
                                                'slug' => ['type' => 'string'],
                                            ]
                                        ]
                                    ],
                                    'labels' => [
                                        'type' => 'array',
                                        'items' => [
                                            'type' => 'object',
                                            'properties' => [
                                                'id' => ['type' => 'integer'],
                                                'name' => ['type' => 'string'],
                                                'bg_color' => ['type' => 'string'],
                                                'text_color' => ['type' => 'string'],
                                            ]
                                        ]
                                    ],
                                    'attachments' => [
                                        'type' => 'array',
                                        'items' => [
                                            'type' => 'object',
                                            'properties' => [
                                                'id' => ['type' => 'integer'],
                                                'file_url' => ['type' => 'string'],
                                                'file_name' => ['type' => 'string'],
                                                'file_type' => ['type' => 'string'],
                                                'file_size' => ['type' => 'integer'],
                                                'date' => ['type' => 'string'],
                                            ]
                                        ]
                                    ],
                                    'checklist' => [
                                        'type' => 'array',
                                        'items' => [
                                            'type' => 'object',
                                            'properties' => [
                                                'id' => ['type' => 'integer'],
                                                'label' => ['type' => 'string'],
                                                'is_checked' => ['type' => 'boolean'],
                                                'sort_order' => ['type' => 'integer'],
                                            ]
                                        ]
                                    ]
                                ],
                            ],
                        ],
                    ],
                ],
            ],
            'labels' => [
                'type' => 'array',
                'items' => [
                    'type' => 'object',
                    'properties' => [
                        'id'          => ['type' => 'integer'],
                        'bg_color'    => ['type' => 'string'],
                        'text_color'  => ['type' => 'string'],
                        'name'        => ['type' => 'string'],
                    ]
                ]
            ]
        ],
    ],
    'boards' => [
        '$schema' => 'http://json-schema.org/draft-04/schema#',
        'title'   => 'zenboard_board_collection',
        'type'    => 'array',
        'items'   => [
            'type'       => 'object',
            'properties' => [
                'board_id' => [
                    'type'        => 'integer',
                    'description' => __('Board ID', 'zenboards'),
                ],
                'project_id' => [
                    'description' => __('Unique identifier for the project.', 'zenboards'),
                    'type'        => 'integer',
                    'context'     => ['view', 'edit'],
                ],
                'folder_id' => [
                    'description' => __('Unique identifier for the folder.', 'zenboards'),
                    'type'        => 'integer',
                    'context'     => ['view', 'edit'],
                ],
                'board_title' => [
                    'type'        => 'string',
                    'description' => __('Board title', 'zenboards'),
                ],
                'board_slug' => [
                    'type'        => 'string',
                    'description' => __('Board slug', 'zenboards'),
                ],
                'board_type' => [
                    'type'        => 'string',
                    'description' => __('Board type', 'zenboards'),
                ],
                'created_at' => [
                    'type'        => 'object',
                    'properties'  => [
                        'date' => [
                            'type'        => 'string',
                            'format'      => 'date-time',
                            'description' => __('Creation datetime', 'zenboards'),
                        ],
                        'timezone_type' => [
                            'type'        => 'integer',
                            'description' => __('Timezone type', 'zenboards'),
                        ],
                        'timezone' => [
                            'type'        => 'string',
                            'description' => __('Timezone name', 'zenboards'),
                        ],
                    ],
                ],
                'owner_id' => [
                    'type'        => 'integer',
                    'description' => __('Owner user ID', 'zenboards'),
                ],
                'member_count' => [
                    'type'        => 'integer',
                    'description' => __('Total number of assignees', 'zenboards'),
                ],
                'board_assignee' => [
                    'type'        => 'array',
                    'description' => __('Board assignees', 'zenboards'),
                    'items'       => [
                        'type'       => 'object',
                        'properties' => [
                            'id' => [
                                'type'        => 'integer',
                                'description' => __('User ID', 'zenboards'),
                            ],
                            'name' => [
                                'type'        => 'string',
                                'description' => __('User name', 'zenboards'),
                            ],
                            'avatar_url' => [
                                'type'        => 'string',
                                'description' => __('User avatar URL', 'zenboards'),
                            ],
                        ],
                    ],
                ],
            ],
        ],
    ],
	'dashboard_overview' => [
		'$schema' => 'http://json-schema.org/draft-04/schema#',
		'title'   => __('Dashboard Overview', 'zenboards'),
		'type'    => 'object',
		'properties' => [
			'assigned_count' => 'integer',
			'unassigned_count' => 'integer',
			'in_progress_count' => 'integer',
			'completed_count' => 'integer',
		]
	]
];
