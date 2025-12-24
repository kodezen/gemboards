const routeMap = {
    feed: [
        "feed_posted", "feed_liked", "comment_liked", "feed_comment",
        "comment_reply", "mentioned_in_feed", "mentioned_in_comment"
    ],
    group: [
        "user_added_in_group", "user_role_changed_in_group"
    ]
};

export const generatePath = (metaData, type) => {
    if (routeMap.feed.includes(type)) return `/feed/${metaData?.route?.feed?.id}`;
    if (routeMap.group.includes(type)) return `/group/${metaData?.group?.id}`;
    return "/";
};
