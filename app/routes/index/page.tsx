import { useSelector } from "react-redux";
import type store from "~/store";
import Feed from "../components/Feed";
import type { Route } from "./+types/page";
import Composer from "./components/Composer";
import RightBar from "./components/RightBar";

// biome-ignore lint/correctness/noEmptyPattern: <explanation>
export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Home | THE iDOLM@STER Vietnam Portal" },
		{ name: "description", content: "Welcome to THE iDOLM@STER Vietnam" },
		{ property: "og:title", content: "Home | THE iDOLM@STER Vietnam Portal" },
		{
			property: "og:description",
			content: "Welcome to THE iDOLM@STER Vietnam",
		},
		{
			property: "og:image",
			content: "https://cdn.tryz.id.vn/Portal%20Image.png",
		},
		{ property: "og:url", content: "https://jibunrest.art" },
		{ name: "twitter:card", content: "summary_large_image" },
		{
			name: "twitter:title",
			content: "Home | THE iDOLM@STER Vietnam Portal",
		},
		{
			name: "twitter:description",
			content: "Welcome to THE iDOLM@STER Vietnam",
		},
		{
			name: "twitter:image",
			content: "https://cdn.tryz.id.vn/Portal%20Image.png",
		},
		{ property: "twitter:url", content: "https://jibunrest.art" },
		{ property: "twitter:domain", content: "jibunrest.art" },
	];
}

export default function Page() {
	const postComposer = useSelector(
		(state: ReturnType<typeof store.getState>) => state.post.show,
	);

	return (
		<div className="m-auto w-200 px-5 py-10 max-w-full text-lg">
			<img
				src="/sig-z.png"
				alt=""
				className="mx-auto h-80 object-contain object-center"
			/>
			<p>
				Mọi chuyện có vẻ đang đi quá sức chịu đựng của mình. Những con người
				từng cùng ngồi coi Live chung với nhau, từng trò chuyện với nhau, từng
				đi ăn chung với nhau, nay lại quay ra xâu xé chính nhau chỉ vì một vấn
				đề không đáng để đưa vào một cộng đồng như thế này. Mình sẽ đóng cửa THE
				iDOLM@STER Việt Nam Portal và jibunrest.art một thời gian cho đến khi
				mình cảm thấy nơi đây trở thành một nơi mình có thể thuộc về một lần
				nữa. Mọi chức năng như Producer ID, Anime, Live, Archive đều sẽ không
				hoạt động cho đến khi có thông báo mới nhất. Hy vọng rằng mọi người đừng
				trưng ra những bộ mặt đạo đức giả xấu xí đấy với nhau nữa. Hẹn gặp lại
				mọi người trong thời gian sắp tới.
			</p>
			<br />
			<p>
				Nếu cần liên hệ mình về các vấn đề liên quan đến THE iDOLM@STER Việt Nam
				Portal, xin hãy ping mình trên Discord.
			</p>
			<br />
			<p className="text-sm">
				P/S: Nếu mọi người còn giữ bất kì thứ gì được thiết kế cho các Producer
				của THE iDOLM@STER Việt Nam, xin hãy trân trọng nó. Đừng chỉ vì hiềm
				khích cá nhân mà biến những thiết kế của chúng ta thành một công cụ để
				tuyên truyền ý kiến cá nhân.
			</p>
		</div>
	);

	return (
		<div className="w-full flex gap-2.5 flex-1 justify-center">
			<div className="relative flex-1 hidden items-end lg:flex flex-col" />
			<div className="w-[650px] max-w-full flex flex-col gap-2.5">
				<Feed url="/posts" />
			</div>
			<div className="flex-1 lg:relative absolute">
				<RightBar />
			</div>
			{postComposer ? <Composer /> : ""}
		</div>
	);
}
