<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\WpOrm\DB;
use ZenBoards\Schemas\FolderSchema;
use ZenBoards\Utils\Helper;

if (! defined("ABSPATH")) exit;

class Folder extends AbstractAjaxHandler
{
    public function __construct()
    {
        $this->actions = [
            'create_folder' => [
                'callback' => [$this, 'create_folder'],
                'permission' => 'manage_projects',
                'fields' => [
                    'id' => 'integer',
                    'project_id' => 'integer',
                    'parent_id' => 'integer',
                    'folder_title' => 'string',
                    'folder_slug' => 'string',
                    'is_private' => 'boolean',
                ]
            ],
            'get_folder' => [
                'callback' => [$this, 'get_folder'],
                'permission' => 'manage_projects',
                'fields' => [ 'id' => 'integer' ]
            ],
            'get_folders' => [
                'callback' => [$this, 'get_folders'],
            ],
            'delete_folder' => [
                'callback' => [$this, 'delete_folder'],
                'permission' => 'manage_projects',
                'fields' => [ 'id' => 'integer' ]
            ],
        ];
    }

    public function create_folder($request)
    {
        $id      = $request['id'] ?? 0;
        $project = $request['project_id'] ?? 0;
        $parent  = $request['parent_id'] ?? null;
        $title   = $request['folder_title'] ?? '';
        $slug    = $request['folder_slug'] ?? sanitize_title($title);
        $private = ! empty($request['is_private']);

        if (empty($project) || empty($title)) {
            wp_send_json_error(['message' => 'Project ID and Folder title are required.']);
        }

        $folder = new DB(Helper::FOLDERS_TABLE_NAME);

        try {
            $data = $folder->updateOrCreate(
                ['id' => $id],
                [
                    'project_id' => $project,
                    'parent_id'  => $parent,
                    'title'      => $title,
                    'slug'       => $slug,
                    'is_private' => $private,
                ]
            );

            wp_send_json_success($data->withSchema(FolderSchema::class)->toArray() ?? []);
        } catch (\Exception $e) {
            wp_send_json_error(['message' => 'Failed: ' . $e->getMessage()]);
        }
    }

    public function get_folder($request)
    {
        $id = $request['id'] ?? 0;
        if (empty($id)) {
            wp_send_json_error(['message' => 'Folder ID is required.']);
        }

        $folder = new DB(Helper::FOLDERS_TABLE_NAME);

        try {
            $data = $folder->findOrFail($id);
            wp_send_json_success($data->withSchema(FolderSchema::class)->toArray() ?? []);
        } catch (\Exception $e) {
            wp_send_json_error(['message' => 'Folder not found: ' . $e->getMessage()]);
        }
    }

    public function get_folders() {
        try {
            $user_id = get_current_user_id();

            if ( Helper::user_is_zenboards_admin( $user_id ) ) {
                $folder = new DB( Helper::FOLDERS_TABLE_NAME );
                $data = $folder->get()->withSchema( FolderSchema::class )->toArray();
                wp_send_json_success( $data ?? [] );
            }

            $project_ids = Helper::get_user_project_ids( $user_id );

            if ( empty( $project_ids ) ) {
                wp_send_json_success( [] );
            }

            $folder = new DB( Helper::FOLDERS_TABLE_NAME );
            $data = $folder
                ->whereIn( 'project_id', $project_ids )
                ->get()
                ->withSchema( FolderSchema::class )
                ->toArray();

            wp_send_json_success( $data ?? [] );

        } catch ( \Exception $e ) {
            wp_send_json_error( [
                'message' => 'Error fetching folders: ' . $e->getMessage(),
                'status'  => 500
            ] );
        }
    }

    public function delete_folder($request)
    {
        $id = $request['id'] ?? 0;
        if (empty($id)) {
            wp_send_json_error(['message' => 'Folder ID is required.']);
        }

        $folder = new DB(Helper::FOLDERS_TABLE_NAME);

        try {
            $deleted = $folder->where('id', '=', $id)->delete();
            if ($deleted) {
                wp_send_json_success(['message' => 'Folder deleted successfully.']);
            } else {
                wp_send_json_error(['message' => 'Failed to delete folder.']);
            }
        } catch (\Exception $e) {
            wp_send_json_error(['message' => 'Error deleting folder: ' . $e->getMessage()]);
        }
    }
}
