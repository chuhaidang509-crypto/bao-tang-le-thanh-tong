export type Slot = 'L' | 'R' | 'L1' | 'L2' | 'R1' | 'R2' | 'FL' | 'FR' | 'F'

export type Exhibit = {
  id: string
  title: string
  subtitle: string
  image: string
  slot: Slot
  paragraphs: string[]
}

export type Room = {
  id: string
  index: number
  label: string
  title: string
  guideSpeech: string
  exhibits: Exhibit[]
}

export const ROOM_DEPTH = 14
export const ROOM_HALF_WIDTH = 7
export const ROOM_HEIGHT = 5
export const DOOR_HALF_WIDTH = 1.8

export function roomCenterZ(index: number) {
  return -(index * ROOM_DEPTH + ROOM_DEPTH / 2)
}

export const ROOMS: Room[] = [
  {
    id: 'sanh-chinh',
    index: 0,
    label: 'Sảnh chờ · Gian chính',
    title: 'Vị minh quân thời Hồng Đức',
    guideSpeech:
      'Kính chào quý khách đến với Bảo tàng những cuộc cải cách của vua Lê Thánh Tông. Tôi là hướng dẫn viên của bảo tàng. Tại gian chính này, quý khách được gặp chân dung nhà vua Lê Tư Thành (1442–1497) – người trị vì Đại Việt suốt 38 năm, đưa đất nước lên đỉnh cao thịnh trị của chế độ quân chủ. Xin mời quý khách nhấp vào từng bức tranh để xem chi tiết, rồi theo tôi sang Gian 1.',
    exhibits: [
      {
        id: 'chan-dung',
        title: 'Chân dung vua Lê Thánh Tông',
        subtitle: '1442 – 1497 · Trị vì 1460 – 1497',
        image: '/art/chan-dung.jpg',
        slot: 'L',
        paragraphs: [
          'Lê Thánh Tông, tên húy là Lê Tư Thành, là con thứ tư của vua Lê Thái Tông và bà Ngô Thị Ngọc Dao. Ông là vị hoàng đế thứ năm của nhà Hậu Lê.',
          'Ông trị vì 38 năm (1460–1497) với hai niên hiệu: Quang Thuận (1460–1469) và Hồng Đức (1470–1497). Đây là giai đoạn Đại Việt phát triển cực thịnh về mọi mặt: chính trị, kinh tế, quân sự, văn hóa và giáo dục.',
          'Ông được hậu thế đánh giá là một trong những vị minh quân tiêu biểu nhất lịch sử Việt Nam, đồng thời là nhà văn hóa, nhà thơ lớn của dân tộc.',
        ],
      },
      {
        id: 'trieu-dinh',
        title: 'Triều đình thời Hồng Đức',
        subtitle: 'Bối cảnh các cuộc cải cách',
        image: '/art/trieu-dinh.jpg',
        slot: 'R',
        paragraphs: [
          'Khi Lê Thánh Tông lên ngôi, bộ máy nhà nước còn cồng kềnh, quyền lực tập trung vào một số đại thần, đơn vị hành chính quá lớn khiến triều đình khó kiểm soát.',
          'Từ năm 1460, và đặc biệt là những năm 1466–1471, nhà vua tiến hành một cuộc cải cách toàn diện nhằm tăng cường quyền lực của nhà vua và xây dựng nhà nước quân chủ trung ương tập quyền chuyên chế ở mức cao độ.',
          'Năm gian trưng bày tiếp theo sẽ lần lượt giới thiệu: thân thế nhà vua, cải cách hành chính, Bộ luật Hồng Đức, quân đội – quốc phòng, và kinh tế – văn hóa – giáo dục.',
        ],
      },
    ],
  },
  {
    id: 'gian-1',
    index: 1,
    label: 'Gian 1',
    title: 'Thân thế và con đường lên ngôi',
    guideSpeech:
      'Đây là Gian 1 – nơi kể về tuổi thơ gian truân và con đường lên ngôi của Lê Tư Thành. Từ một hoàng tử phải sinh ra ngoài cung, ông đã trở thành vị vua được các đại thần tin tưởng đón về trị vì đất nước khi mới 18 tuổi.',
    exhibits: [
      {
        id: 'g1-ra-doi',
        title: 'Hoàng tử sinh ra nơi chùa Huy Văn',
        subtitle: 'Năm Nhâm Tuất 1442',
        image: '/art/g1-ra-doi.jpg',
        slot: 'L1',
        paragraphs: [
          'Lê Tư Thành sinh ngày 20 tháng 7 năm Nhâm Tuất (1442). Mẹ ông là bà Ngô Thị Ngọc Dao, bị bà Nguyễn Thị Anh ganh ghét, hãm hại nên phải lánh ra ngoài cung, ở tại chùa Huy Văn (Thăng Long).',
          'Tương truyền, trong thời gian gian khó ấy, mẹ con bà được Nguyễn Trãi và Nguyễn Thị Lộ giúp đỡ, che chở. Cùng năm 1442, vua cha Lê Thái Tông đột ngột qua đời trong vụ án Lệ Chi Viên.',
        ],
      },
      {
        id: 'g1-hoc-tap',
        title: 'Tuổi trẻ ham học',
        subtitle: 'Bình Nguyên vương Lê Tư Thành',
        image: '/art/g1-hoc-tap.jpg',
        slot: 'R1',
        paragraphs: [
          'Lớn lên, Lê Tư Thành được phong tước Bình Nguyên vương, ra ở cung riêng. Ông nổi tiếng thông minh, chăm chỉ, ngày đêm đọc sách, nghiền ngẫm kinh sử, binh thư, am hiểu cả văn chương lẫn việc nước.',
          'Chính nền tảng học vấn sâu rộng ấy về sau giúp ông trở thành một vị vua vừa giỏi trị quốc vừa là nhà thơ, nhà văn hóa lớn.',
        ],
      },
      {
        id: 'g1-len-ngoi',
        title: 'Lên ngôi hoàng đế',
        subtitle: 'Tháng 6 năm 1460 · Niên hiệu Quang Thuận',
        image: '/art/g1-len-ngoi.jpg',
        slot: 'FL',
        paragraphs: [
          'Năm 1459, Lê Nghi Dân làm chính biến giết vua Lê Nhân Tông để cướp ngôi. Năm 1460, các đại thần Nguyễn Xí, Đinh Liệt cùng nhiều công thần khai quốc phế bỏ Nghi Dân và đón Lê Tư Thành lên ngôi.',
          'Ông lên ngôi khi 18 tuổi, đặt niên hiệu Quang Thuận (1460–1469), sau đổi thành Hồng Đức (1470–1497). Ngay từ đầu, nhà vua đã bắt tay vào xây dựng và chấn chỉnh bộ máy nhà nước.',
        ],
      },
    ],
  },
  {
    id: 'gian-2',
    index: 2,
    label: 'Gian 2',
    title: 'Cải cách hành chính',
    guideSpeech:
      'Gian 2 giới thiệu cuộc cải cách hành chính – trọng tâm trong sự nghiệp của Lê Thánh Tông. Nhà vua bãi bỏ các chức quan trung gian, đặt ra Lục bộ ở trung ương và chia cả nước thành 13 đạo thừa tuyên, tạo nên một bộ máy tập quyền chặt chẽ chưa từng có.',
    exhibits: [
      {
        id: 'g2-luc-bo',
        title: 'Bộ máy trung ương: Lục bộ',
        subtitle: 'Vua nắm mọi quyền hành',
        image: '/art/g2-luc-bo.jpg',
        slot: 'L1',
        paragraphs: [
          'Lê Thánh Tông bãi bỏ các chức quan đại thần có quyền lực lớn như Tướng quốc, Đại tổng quản, Đại hành khiển. Vua trực tiếp nắm mọi quyền hành, kể cả chức Tổng chỉ huy quân đội.',
          'Ở trung ương đặt Lục bộ: Lại, Hộ, Lễ, Binh, Hình, Công – mỗi bộ phụ trách một lĩnh vực, đứng đầu là Thượng thư. Bên cạnh là các cơ quan chuyên môn như Hàn lâm viện, Quốc sử viện, Ngự sử đài và Lục khoa để giám sát, can gián.',
          'Nhà vua còn định lệ khảo khóa quan lại (3 năm sơ khảo, 6 năm tái khảo, 9 năm thông khảo) và luật hồi tị: quan lại không được làm quan ở quê mình.',
        ],
      },
      {
        id: 'g2-dia-phuong',
        title: '13 đạo thừa tuyên',
        subtitle: 'Chính quyền địa phương',
        image: '/art/g2-dia-phuong.jpg',
        slot: 'R1',
        paragraphs: [
          'Năm 1466, nhà vua chia cả nước thành 12 đạo thừa tuyên; năm 1471 đặt thêm thừa tuyên Quảng Nam, nâng lên 13 đạo thừa tuyên.',
          'Mỗi đạo có 3 ty phụ trách 3 mặt: Đô ty (quân sự), Thừa ty (hành chính, dân sự), Hiến ty (thanh tra, giám sát). Dưới đạo là phủ, huyện (châu), và đơn vị cơ sở là xã do xã trưởng đứng đầu.',
          'Việc chia nhỏ đơn vị hành chính và tách bạch quyền lực giúp triều đình kiểm soát chặt chẽ các địa phương, hạn chế sự lạm quyền.',
        ],
      },
      {
        id: 'g2-ban-do',
        title: 'Hồng Đức bản đồ',
        subtitle: 'Năm 1490',
        image: '/art/g2-ban-do.jpg',
        slot: 'FL',
        paragraphs: [
          'Năm 1490, Lê Thánh Tông cho các đạo vẽ bản đồ địa phương mình, rồi tổng hợp thành bộ "Hồng Đức bản đồ" – bộ bản đồ quốc gia đầu tiên của Việt Nam.',
          'Bản đồ ghi rõ núi sông, đường sá, địa danh, là bằng chứng quan trọng khẳng định chủ quyền lãnh thổ Đại Việt và phục vụ công tác quản lý đất nước.',
        ],
      },
    ],
  },
  {
    id: 'gian-3',
    index: 3,
    label: 'Gian 3',
    title: 'Luật Hồng Đức',
    guideSpeech:
      'Chào mừng quý khách đến Gian 3 – gian trưng bày về Quốc triều hình luật, hay còn gọi là Luật Hồng Đức. Đây là bộ luật hoàn chỉnh và tiến bộ nhất thời phong kiến Việt Nam, với nhiều điều khoản bảo vệ quyền lợi của phụ nữ.',
    exhibits: [
      {
        id: 'g3-bo-luat',
        title: 'Quốc triều hình luật',
        subtitle: 'Ban hành năm 1483',
        image: '/art/g3-bo-luat.jpg',
        slot: 'L1',
        paragraphs: [
          'Năm 1483, Lê Thánh Tông cho soạn và ban hành bộ "Quốc triều hình luật", thường gọi là Luật Hồng Đức. Bộ luật gồm 6 quyển, 13 chương với 722 điều.',
          'Đây là bộ luật đầy đủ, hoàn chỉnh nhất của Việt Nam thời phong kiến, điều chỉnh nhiều lĩnh vực: hình sự, dân sự, hôn nhân gia đình, đất đai, tố tụng…',
        ],
      },
      {
        id: 'g3-xu-an',
        title: 'Bảo vệ triều đình và sản xuất',
        subtitle: 'Nội dung chính của bộ luật',
        image: '/art/g3-xu-an.jpg',
        slot: 'R1',
        paragraphs: [
          'Bộ luật bảo vệ quyền lợi của nhà vua, hoàng tộc và giai cấp thống trị; bảo vệ chủ quyền quốc gia và trật tự xã hội.',
          'Luật khuyến khích phát triển kinh tế nông nghiệp: nghiêm cấm giết trâu bò, bảo vệ đê điều, xử phạt nghiêm việc chiếm đoạt ruộng đất công.',
          'Người già, trẻ em, người tàn tật phạm tội được xem xét giảm nhẹ hình phạt – thể hiện tính nhân đạo của bộ luật.',
        ],
      },
      {
        id: 'g3-phu-nu',
        title: 'Quyền lợi của người phụ nữ',
        subtitle: 'Điểm tiến bộ nổi bật',
        image: '/art/g3-phu-nu.jpg',
        slot: 'FL',
        paragraphs: [
          'Luật Hồng Đức có nhiều điều khoản bảo vệ phụ nữ hiếm thấy thời phong kiến: con gái được hưởng quyền thừa kế tài sản như con trai; người vợ có quyền sở hữu tài sản riêng.',
          'Người vợ được quyền xin ly hôn nếu người chồng bỏ lửng vợ một thời gian theo luật định; nghiêm trị hành vi xâm hại phụ nữ.',
          'Những quy định này thể hiện tính dân tộc và tiến bộ của bộ luật, gắn với truyền thống tôn trọng phụ nữ của người Việt.',
        ],
      },
    ],
  },
  {
    id: 'gian-4',
    index: 4,
    label: 'Gian 4',
    title: 'Quân đội và quốc phòng',
    guideSpeech:
      'Quý khách đang ở Gian 4 – Quân đội và quốc phòng. Lê Thánh Tông xây dựng quân đội theo chế độ "ngụ binh ư nông", chú trọng luyện tập và kiên quyết bảo vệ từng tấc đất của Tổ quốc.',
    exhibits: [
      {
        id: 'g4-luyen-quan',
        title: 'Tổ chức và luyện tập quân đội',
        subtitle: 'Chế độ "ngụ binh ư nông"',
        image: '/art/g4-luyen-quan.jpg',
        slot: 'L1',
        paragraphs: [
          'Quân đội được tổ chức theo chế độ "ngụ binh ư nông" (gửi binh ở nhà nông): binh lính luân phiên về sản xuất, khi cần thì triệu tập.',
          'Quân đội gồm hai bộ phận: quân triều đình (cấm binh) và quân địa phương (ngoại binh). Cả nước chia thành 5 phủ đô đốc. Quân lính được luyện tập võ nghệ, trận đồ thủy bộ thường xuyên.',
        ],
      },
      {
        id: 'g4-bien-cuong',
        title: 'Giữ gìn biên cương',
        subtitle: '"Một thước núi, một tấc sông…"',
        image: '/art/g4-bien-cuong.jpg',
        slot: 'R1',
        paragraphs: [
          'Nhà vua đặc biệt coi trọng việc bảo vệ chủ quyền lãnh thổ. Ông căn dặn quần thần: "Một thước núi, một tấc sông của ta, lẽ nào lại nên vứt bỏ… Nếu ngươi dám đem một thước, một tấc đất của Thái Tổ làm mồi cho giặc thì tội phải tru di".',
          'Các vùng biên giới được bố trí quân đóng giữ, đồn lũy được củng cố, góp phần giữ vững nền độc lập của Đại Việt.',
        ],
      },
      {
        id: 'g4-nam-tien',
        title: 'Cuộc hành quân năm 1471',
        subtitle: 'Lập thừa tuyên Quảng Nam',
        image: '/art/g4-nam-tien.jpg',
        slot: 'FL',
        paragraphs: [
          'Năm 1471, Lê Thánh Tông thân chinh đem quân đánh Chiêm Thành, sau đó lập thừa tuyên Quảng Nam – đạo thừa tuyên thứ 13 của Đại Việt.',
          'Cương vực đất nước được mở rộng về phía Nam, quốc phòng được tăng cường, khẳng định sức mạnh của quốc gia Đại Việt thời Hồng Đức.',
        ],
      },
    ],
  },
  {
    id: 'gian-5',
    index: 5,
    label: 'Gian 5',
    title: 'Kinh tế · Văn hóa · Giáo dục',
    guideSpeech:
      'Đây là Gian 5, gian cuối cùng của hành trình. Tại đây, quý khách sẽ thấy những thành tựu về kinh tế, văn hóa và giáo dục thời Hồng Đức: phép quân điền, Hội Tao Đàn, các khoa thi tiến sĩ và những tấm bia đá tại Văn Miếu. Cảm ơn quý khách đã đồng hành cùng tôi!',
    exhibits: [
      {
        id: 'g5-quan-dien',
        title: 'Phép quân điền – khuyến nông',
        subtitle: 'Phát triển kinh tế nông nghiệp',
        image: '/art/g5-quan-dien.jpg',
        slot: 'L1',
        paragraphs: [
          'Nhà vua ban hành phép quân điền: ruộng đất công ở làng xã được chia cho mọi người, từ quan lại đến dân nghèo, theo định kỳ. Bên cạnh đó là chế độ lộc điền cho quan lại.',
          'Triều đình đặt các chức Khuyến nông sứ, Hà đê sứ; khuyến khích khai hoang, lập đồn điền, đắp đê, đào kênh. Nhờ đó nông nghiệp phát triển, đời sống nhân dân ổn định.',
        ],
      },
      {
        id: 'g5-tao-dan',
        title: 'Hội Tao Đàn',
        subtitle: 'Thành lập năm 1495 · 28 văn thần',
        image: '/art/g5-tao-dan.jpg',
        slot: 'L2',
        paragraphs: [
          'Năm 1495, Lê Thánh Tông lập Hội Tao Đàn gồm 28 văn thần (Tao Đàn nhị thập bát tú), nhà vua làm Tao Đàn nguyên súy, Thân Nhân Trung và Đỗ Nhuận làm phó nguyên súy.',
          'Nhà vua để lại nhiều tác phẩm giá trị như "Hồng Đức quốc âm thi tập", "Thiên Nam dư hạ tập", "Quỳnh uyển cửu ca"… Nho giáo được đề cao, trở thành hệ tư tưởng chính thống.',
        ],
      },
      {
        id: 'g5-thi-cu',
        title: 'Khoa cử thịnh đạt',
        subtitle: '12 khoa thi · 501 tiến sĩ',
        image: '/art/g5-thi-cu.jpg',
        slot: 'R1',
        paragraphs: [
          'Lê Thánh Tông đặc biệt coi trọng giáo dục, mở rộng Quốc Tử Giám, nhà Thái học; định lệ cứ 3 năm mở một khoa thi Hội.',
          'Dưới triều ông đã tổ chức 12 khoa thi tiến sĩ, lấy đỗ 501 tiến sĩ và 9 trạng nguyên. Giáo dục và khoa cử trở thành con đường chính để tuyển chọn nhân tài cho đất nước.',
        ],
      },
      {
        id: 'g5-bia-tien-si',
        title: 'Bia tiến sĩ ở Văn Miếu',
        subtitle: 'Dựng từ năm 1484',
        image: '/art/g5-bia-tien-si.jpg',
        slot: 'R2',
        paragraphs: [
          'Năm 1484, nhà vua cho dựng bia đá khắc tên những người đỗ tiến sĩ tại Văn Miếu – Quốc Tử Giám, bắt đầu từ khoa thi năm 1442.',
          'Hệ thống 82 bia tiến sĩ hiện còn tại Văn Miếu đã được UNESCO công nhận là Di sản tư liệu thế giới, minh chứng cho truyền thống hiếu học và tôn vinh hiền tài của dân tộc.',
        ],
      },
    ],
  },
]

export const ALL_EXHIBITS = ROOMS.flatMap((room) =>
  room.exhibits.map((exhibit) => ({ ...exhibit, roomIndex: room.index })),
)

export const OUTSIDE_SPEECH =
  'Chào mừng quý khách! Xin mời quý khách mua vé tại quầy bên trái, sau đó trình vé cho nhân viên soát vé bên phải cổng để vào bảo tàng.'
