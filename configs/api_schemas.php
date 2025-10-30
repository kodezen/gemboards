<?php

return [
	'boards'             => [
		'$schema' => 'http://json-schema.org/draft-04/schema#',
		'title'   => 'zenboard_board_collection',
		'type'    => 'array',
		'items'   => [
			'type'       => 'object',
			'properties' => [
				'board_id'       => [
					'type'        => 'integer',
					'description' => __( 'Board ID', 'zenboards' ),
				],
				'project_id'     => [
					'description' => __( 'Unique identifier for the project.', 'zenboards' ),
					'type'        => 'integer',
					'context'     => [ 'view', 'edit' ],
				],
				'folder_id'      => [
					'description' => __( 'Unique identifier for the folder.', 'zenboards' ),
					'type'        => 'integer',
					'context'     => [ 'view', 'edit' ],
				],
				'board_title'    => [
					'type'        => 'string',
					'description' => __( 'Board title', 'zenboards' ),
				],
				'board_slug'     => [
					'type'        => 'string',
					'description' => __( 'Board slug', 'zenboards' ),
				],
				'board_type'     => [
					'type'        => 'string',
					'description' => __( 'Board type', 'zenboards' ),
				],
				'created_at'     => [
					'type'       => 'object',
					'properties' => [
						'date'          => [
							'type'        => 'string',
							'format'      => 'date-time',
							'description' => __( 'Creation datetime', 'zenboards' ),
						],
						'timezone_type' => [
							'type'        => 'integer',
							'description' => __( 'Timezone type', 'zenboards' ),
						],
						'timezone'      => [
							'type'        => 'string',
							'description' => __( 'Timezone name', 'zenboards' ),
						],
					],
				],
				'owner_id'       => [
					'type'        => 'integer',
					'description' => __( 'Owner user ID', 'zenboards' ),
				],
				'member_count'   => [
					'type'        => 'integer',
					'description' => __( 'Total number of assignees', 'zenboards' ),
				],
				'board_assignee' => [
					'type'        => 'array',
					'description' => __( 'Board assignees', 'zenboards' ),
					'items'       => [
						'type'       => 'object',
						'properties' => [
							'id'         => [
								'type'        => 'integer',
								'description' => __( 'User ID', 'zenboards' ),
							],
							'name'       => [
								'type'        => 'string',
								'description' => __( 'User name', 'zenboards' ),
							],
							'avatar_url' => [
								'type'        => 'string',
								'description' => __( 'User avatar URL', 'zenboards' ),
							],
						],
					],
				],
			],
		],
	],
	'dashboard_overview' => [
		'$schema'    => 'http://json-schema.org/draft-04/schema#',
		'title'      => __( 'Dashboard Overview', 'zenboards' ),
		'type'       => 'object',
		'properties' => [
			'assigned_count'    => 'integer',
			'unassigned_count'  => 'integer',
			'in_progress_count' => 'integer',
			'completed_count'   => 'integer',
		]
	],
	'tasks'              => [
		'$schema' => 'http://json-schema.org/draft-04/schema#',
		'title'   => __( 'Tasks', 'zenboards' ),
		'type'    => 'array',
		'items'   => [
			'type'       => 'object',
			'properties' => [
				'id'           => [
					'type'        => 'integer',
					'description' => __( 'Card ID', 'zenboards' ),
				],
				'task_id'      => [
					'type'        => 'integer',
					'description' => __( 'Task ID', 'zenboards' ),
				],
				'board_id'     => [
					'type'        => 'integer',
					'description' => __( 'Board ID', 'zenboards' ),
				],
				'column_id'    => [
					'type'        => 'integer',
					'description' => __( 'Column ID', 'zenboards' ),
				],
				'sprint_id'    => [
					'type'        => 'integer',
					'description' => __( 'Sprint ID', 'zenboards' ),
				],
				'sort_order'   => [
					'type'        => 'integer',
					'description' => __( 'Sort Order', 'zenboards' ),
				],
				'archived'     => [
					'type'        => 'integer',
					'description' => __( 'Archived', 'zenboards' ),
				],
				'due_date'     => [
					'type'        => 'string',
					'description' => __( 'Due Date', 'zenboards' ),
				],
				'is_completed' => [
					'type'        => 'boolean',
					'description' => __( 'Is Completed?', 'zenboards' ),
				],
				'ass_user_id'  => [
					'type'        => 'integer',
					'description' => __( 'Associate user id', 'zenboards' ),
				],
				'board_title'  => [
					'type'        => 'string',
					'description' => __( 'Board title', 'zenboards' ),
				],
				'column_title' => [
					'type'        => 'string',
					'description' => __( 'Column title', 'zenboards' ),
				],
			],
		]
	],
	'users'              => [
		'$schema' => 'http://json-schema.org/draft-04/schema#',
		'title'   => __( 'Users', 'zenboards' ),
		'type'    => 'array',
		'items'   => [
			'type'       => 'object',
			'properties' => [
				'id'          => [
					'type'        => 'integer',
					'description' => __( 'User ID', 'zenboards' ),
				],
				'first_name'  => [
					'type'        => 'string',
					'description' => __( 'User\'s First Name', 'zenboards' ),
				],
				'last_name'   => [
					'type'        => 'string',
					'description' => __( 'User\'s Last Name', 'zenboards' ),
				],
				'name'        => [
					'type'        => 'string',
					'description' => __( 'User\'s Display Name', 'zenboards' ),
				],
				'email'       => [
					'type'        => 'string',
					'description' => __( 'User\'s Email', 'zenboards' ),
				],
				'url'         => [
					'type'        => 'string',
					'description' => __( 'User\'s URL', 'zenboards' ),
				],
				'description' => [
					'type'        => 'string',
					'description' => __( 'User\'s Description', 'zenboards' ),
				],
				'avatar_url'  => [
					'type'        => 'string',
					'description' => __( 'User\'s avatar URL', 'zenboards' ),
				],
				'registered'  => [
					'type'        => 'string',
					'description' => __( 'User\'s registered date', 'zenboards' ),
				],
				'permissions' => [
					'type'  => 'array',
					'items' => [
						'type'       => 'object',
						'properties' => [
							'permission_id' => [
								'type'        => 'integer',
								'description' => __( 'Permission ID', 'zenboards' ),
							],
							'project_id'    => [
								'type'        => 'integer',
								'description' => __( 'Project ID', 'zenboards' ),
							],
							'user_id'       => [
								'type'        => 'integer',
								'description' => __( 'User ID', 'zenboards' ),
							],
							'role'     => [
								'type'        => 'string',
								'description' => __( 'Project\'s role', 'zenboards' ),
							],
							'type'     => [
								'type'        => 'string',
								'description' => __( 'Permission\'s type', 'zenboards' ),
							],
							'owner_id'      => [
								'type'        => 'integer',
								'description' => __( 'Project\'s Owner Id', 'zenboards' ),
							],
							'title'         => [
								'type'        => 'string',
								'description' => __( 'Project\'s title', 'zenboards' ),
							],
							'slug'          => [
								'type'        => 'string',
								'description' => __( 'Project\'s slug', 'zenboards' ),
							],
							'project_status'          => [
								'type'        => 'string',
								'description' => __( 'Project\'s status', 'zenboards' ),
							],
							'description'          => [
								'type'        => 'string',
								'description' => __( 'Project\'s description', 'zenboards' ),
							],
							'icon'          => [
								'type'        => 'string',
								'description' => __( 'Project\'s icon', 'zenboards' ),
							],
							'color'          => [
								'type'        => 'string',
								'description' => __( 'Project\'s color', 'zenboards' ),
							],
							'created_at'          => [
								'type'        => 'string',
								'description' => __( 'Project\'s created date', 'zenboards' ),
							],
							'updated_at'          => [
								'type'        => 'string',
								'description' => __( 'Project\'s updated date', 'zenboards' ),
							],
						]
					]
				]
			],
		],
	],
];
