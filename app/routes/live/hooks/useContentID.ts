import { useEffect, useState } from "react";
import type { LiveArchiveDto, LiveChannelDto } from "~/services/live.services";

export const isWebKit = () => {
	return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
};

type StreamConfig = {
	url: string;
	drmConfig?: { license: string; certificate?: string };
	type: "dash" | "hls" | "whep";
};

const getReturnValue = (
	json: any,
	archiveData: LiveArchiveDto,
	channelData: LiveChannelDto,
	isLive: boolean,
): StreamConfig => {
	const widevineServer = `${import.meta.env.VITE_BACKEND_API}/live/events/${archiveData.event_id}/archives/${archiveData.id}/channels/${channelData.id}/drm`;
	const fairplayServer = `${import.meta.env.VITE_BACKEND_API}/live/events/${archiveData.event_id}/archives/${archiveData.id}/channels/${channelData.id}/fair`;
	const fairplayCertificate = `${import.meta.env.VITE_BACKEND_API}/live/events/${archiveData.event_id}/archives/${archiveData.id}/channels/${channelData.id}/fair_cert`;

	if (isLive) {
		if ("custom_live_url" in json.payload.channel) {
			return {
				url: json.payload.channel.custom_live_url,
				type: "hls",
			};
		}

		if (isWebKit()) {
			return {
				url: json.payload.channel.custom_drm_hls_live_url,
				drmConfig: {
					license: fairplayServer,
					certificate: fairplayCertificate,
				},
				type: "hls",
			};
		}

		return {
			url: json.payload.channel.custom_drm_dash_live_url,
			drmConfig: {
				license: widevineServer,
			},
			type: "dash",
		};
	}

	if (isWebKit()) {
		return {
			url: json.payload.streaming_url,
			drmConfig: {
				license: fairplayServer,
				certificate: fairplayCertificate,
			},
			type: "hls",
		};
	}

	return {
		url: json.payload.dash_streaming_url ?? json.payload.streaming_url,
		drmConfig: {
			license: widevineServer,
		},
		type: "dash",
	};
};

export default function useContentID(
	data: LiveChannelDto | null,
	archiveData: LiveArchiveDto | null,
) {
	const [config, setConfig] = useState<StreamConfig | null>(null);

	useEffect(() => {
		if (!data || !archiveData) return;

		const { channel_id, url } = data;
		const { archive } = archiveData;

		if (url) {
			setConfig({ url, type: data.stream_type ?? "hls" });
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
				setConfig(getReturnValue(json, archiveData, data, !archive));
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

	return config;
}
