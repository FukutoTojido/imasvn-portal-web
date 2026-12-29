import {
	index,
	layout,
	type RouteConfig,
	route,
} from "@react-router/dev/routes";

export default [
	layout("routes/layout.tsx", [
		// route("/*?", "routes/index/page.tsx"),
		layout("routes/whitelist.tsx", [
			layout("routes/nav.tsx", [
				index("routes/index/page.tsx"),
				route("users/:id", "routes/users/page.tsx"),
				route("posts/:id", "routes/posts/page.tsx"),
				route("calendar", "routes/calendar/page.tsx"),
				route("characters", "routes/calendar/characters/page.tsx"),
			]),
			layout("routes/live/layout.tsx", [
				route(
					"streams/:slug/archives/:broadcast_id",
					"routes/live/streams/player.tsx",
				),
				route(
					"streams/:slug/lives/:broadcast_slug",
					"routes/live/streams/live_player.tsx",
				),
				route("streams/:slug", "routes/live/streams/decoy.tsx"),
			]),
			layout("routes/live/chat/layout.tsx", [
				route(
					"streams/:slug/lives/:broadcast_slug/chat",
					"routes/live/chat/page.tsx",
				),
			]),
			layout("routes/contents/layout.tsx", [
				route("streams", "routes/live/streams/page.tsx"),
				route("anime", "routes/contents/anime/page.tsx"),
				route("anime/:id", "routes/contents/anime/[anime-id].tsx"),
				route(
					"anime/:id/episode/:episode",
					"routes/contents/anime/[episode-id].tsx",
				),
			]),
		]),
		layout("routes/login/layout.tsx", [
			route("login", "routes/login/page.tsx"),
		]),
		layout("routes/admin/layout.tsx", [
			route("admin", "routes/admin/page.tsx"),
			route("admin/producers", "routes/admin/producers/page.tsx"),
			route("admin/producers/:id", "routes/admin/producers/[id].tsx"),
			route("admin/cards", "routes/admin/cards/page.tsx"),
			route("admin/cards/:id", "routes/admin/cards/[id].tsx"),
			route("admin/idols", "routes/admin/idols/page.tsx"),
			route("admin/idols/:id", "routes/admin/idols/[id].tsx"),
			route("admin/events", "routes/admin/events.tsx"),
			route("admin/users", "routes/admin/users.tsx"),
			route("admin/live", "routes/admin/live/page.tsx"),
			route("admin/live/:id", "routes/admin/live/[id].tsx"),
			route("admin/anime", "routes/admin/contents/anime/page.tsx"),
			route("admin/anime/:id", "routes/admin/contents/anime/[anime-id].tsx"),
		]),
	]),
	// route("producer-id/:id", "routes/producer-id/page.tsx"),
	// route("og/:id", "routes/og/page.tsx"),
] satisfies RouteConfig;
