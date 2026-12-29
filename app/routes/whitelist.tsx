import { useSelector } from "react-redux";
import { Outlet } from "react-router";
import type store from "~/store";
import { ROLE, UserType } from "~/types";

export default function Whitelist() {
	const me = useSelector(
		(state: ReturnType<typeof store.getState>) => state.auth.user,
	);

	if (
		!me ||
		me.authType !== UserType.OK ||
		(!me.isWhitelisted && me.role !== ROLE.ADMIN)
	) {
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
					đề không đáng để đưa vào một cộng đồng như thế này. Mình sẽ đóng cửa
					THE iDOLM@STER Việt Nam Portal và jibunrest.art một thời gian cho đến
					khi mình cảm thấy nơi đây trở thành một nơi mình có thể thuộc về một
					lần nữa. Mọi chức năng như Producer ID, Anime, Live, Archive đều sẽ
					không hoạt động cho đến khi có thông báo mới nhất. Hy vọng rằng mọi
					người đừng trưng ra những bộ mặt đạo đức giả xấu xí đấy với nhau nữa.
					Hẹn gặp lại mọi người trong thời gian sắp tới.
				</p>
				<br />
				<p>
					Nếu cần liên hệ mình về các vấn đề liên quan đến THE iDOLM@STER Việt
					Nam Portal, xin hãy ping mình trên Discord.
				</p>
				<br />
				<p className="text-sm">
					P/S: Nếu mọi người còn giữ bất kì thứ gì được thiết kế cho các
					Producer của THE iDOLM@STER Việt Nam, xin hãy trân trọng nó. Đừng chỉ
					vì hiềm khích cá nhân mà biến những thiết kế của chúng ta thành một
					công cụ để tuyên truyền ý kiến cá nhân.
				</p>
			</div>
		);
	}

	return <Outlet />;
}
