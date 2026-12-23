import { useEffect, useState } from "react";
import type { LiveArchiveDto, LiveChannelDto } from "~/services/live.services";

const isWebKit = () => {
	return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
};

const getReturnValue = (json: any, isLive: boolean) => {
	if (isLive) {
		if ("custom_live_url" in json.payload.channel) {
			return json.payload.channel.custom_live_url;
		}

		if (isWebKit()) {
			return json.payload.channel.custom_drm_hls_live_url;
		}

		return json.payload.channel.custom_drm_dash_live_url;
	}

	if (isWebKit()) {
		return json.payload.streaming_url;
	}

	return json.payload.dash_streaming_url ?? json.payload.streaming_url;
};

export default function useContentID(
	data: LiveChannelDto | null,
	archiveData: LiveArchiveDto | null,
) {
	const [url, setURL] = useState<string | null>(null);

	useEffect(() => {
		if (!data || !archiveData) return;

		const { channel_id, url } = data;
		const { archive } = archiveData;

		if (url) {
			setURL(url);
			return;
		}

		const controller = new AbortController();

		const fetchBearer = async () => {
			const url = archive
				? `${import.meta.env.VITE_BACKEND_API}/hls/vod/${channel_id}`
				: `${import.meta.env.VITE_BACKEND_API}/hls/live/${channel_id}`;

			try {
				const res = await fetch(url, {
					credentials: "include",
					signal: controller.signal,
				});

				if (!res.ok) {
					throw new Error("Cannot get URL from S");
				}

				const json = await res.json();
				setURL(getReturnValue(json, !archive));
			} catch (error) {
				console.error(error);
				return;
			}
		};

		fetchBearer();

		return () => {
			controller.abort();
		};
	}, [data, archiveData]);

	return url;
}
