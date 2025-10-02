<?php

namespace ZenBoards\Schemas;

class BoardSchema
{
    public static array $casts = [
        'id'           => 'int',
        'project_id'   => 'int',
        'folder_id'    => 'int',
        'board_type'   => 'string',
        'board_status' => 'string',
        'title'        => 'string',
        'slug'         => 'slug',
        'owner_id'     => 'int',
        'created_at'   => 'datetime',
        'updated_at'     => 'datetime',
        'icon_color'   => 'string',
        'is_private'   => 'boolean',
    ];
}
