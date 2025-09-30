<?php

namespace ZenBoards\Schemas;

class ProjectSchema
{
    public static array $casts = [
        'id'             => 'int',
        'owner_id'       => 'int',
        'title'          => 'string',
        'slug'           => 'slug',
        'project_status' => 'string',
        'description'    => 'string',
        'icon'           => 'string',
        'color'          => 'string',
        'created_at'     => 'datetime',
        'updated_at'     => 'datetime',
    ];
}
