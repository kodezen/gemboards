<?php

namespace ZenBoards\Schemas;

class FolderSchema
{
    public static array $casts = [
        'id'         => 'int',
        'project_id' => 'int',
        'parent_id'  => 'int',
        'title'      => 'string',
        'slug'       => 'slug',
        'is_private' => 'bool',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];
}
