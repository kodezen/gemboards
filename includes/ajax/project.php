<?php

namespace ZenBoards\Ajax;

use ZenBoards\Classes\AbstractAjaxHandler;
use ZenBoards\WpOrm\DB;
use ZenBoards\Schemas\ProjectSchema;
use ZenBoards\Utils\Helper;

if (! defined("ABSPATH")) exit;

class Project extends AbstractAjaxHandler
{
    public function __construct()
    {
        $this->actions = [
            'create_project' => [
                'callback' => [$this, 'create_project'],
                'capability' => 'manage_options',
                'fields' => [
                    'id' => 'integer',
                    'project_title' => 'string',
                    'project_slug' => 'string',
                    'description' => 'string',
                    'icon' => 'string',
                    'color' => 'string',
                    'owner_id' => 'integer',
                ]
            ],
            'get_project' => [
                'callback' => [$this, 'get_project'],
                'capability' => 'manage_options',
                'fields' => [ 'id' => 'integer' ]
            ],
            'get_projects' => [
                'callback' => [$this, 'get_projects'],
                'capability' => 'manage_options',
            ],
            'delete_project' => [
                'callback' => [$this, 'delete_project'],
                'capability' => 'manage_options',
                'fields' => [ 'id' => 'integer' ]
            ],
        ];
    }

    public function create_project($request)
    {
        $id     = $request['id'] ?? 0;
        $title  = $request['project_title'] ?? '';
        $slug   = $request['project_slug'] ?? sanitize_title($title);
        $desc   = $request['description'] ?? '';
        $icon   = $request['icon'] ?? null;
        $color  = $request['color'] ?? null;
        $owner  = $request['owner_id'] ?? get_current_user_id();

        if (empty($title)) {
            wp_send_json_error(['message' => 'Project title is required.']);
        }

        $project = new DB(Helper::PROJECTS_TABLE_NAME);

        try {
            $data = $project->updateOrCreate(
                ['id' => $id],
                [
                    'title'       => $title,
                    'slug'        => $slug,
                    'description' => $desc,
                    'icon'        => $icon,
                    'color'       => $color,
                    'owner_id'    => $owner,
                ]
            );

            wp_send_json_success($data->withSchema(ProjectSchema::class)->toArray() ?? []);
        } catch (\Exception $e) {
            wp_send_json_error(['message' => 'Failed: ' . $e->getMessage()]);
        }
    }

    public function get_project($request)
    {
        $id = $request['id'] ?? 0;
        if (empty($id)) {
            wp_send_json_error(['message' => 'Project ID is required.']);
        }

        $project = new DB(Helper::PROJECTS_TABLE_NAME);

        try {
            $data = $project->findOrFail($id);
            wp_send_json_success($data->withSchema(ProjectSchema::class)->toArray() ?? []);
        } catch (\Exception $e) {
            wp_send_json_error(['message' => 'Project not found: ' . $e->getMessage()]);
        }
    }

    public function get_projects()
    {
        $project = new DB(Helper::PROJECTS_TABLE_NAME);

        try {
            $data = $project->get()->withSchema(ProjectSchema::class)->toArray();
            wp_send_json_success($data ?? []);
        } catch (\Exception $e) {
            wp_send_json_error(['message' => 'Error fetching projects: ' . $e->getMessage()]);
        }
    }

    public function delete_project($request)
    {
        $id = $request['id'] ?? 0;
        if (empty($id)) {
            wp_send_json_error(['message' => 'Project ID is required.']);
        }

        $project = new DB(Helper::PROJECTS_TABLE_NAME);

        try {
            $deleted = $project->where('id', '=', $id)->delete();
            if ($deleted) {
                wp_send_json_success(['message' => 'Project deleted successfully.']);
            } else {
                wp_send_json_error(['message' => 'Failed to delete project.']);
            }
        } catch (\Exception $e) {
            wp_send_json_error(['message' => 'Error deleting project: ' . $e->getMessage()]);
        }
    }
}
