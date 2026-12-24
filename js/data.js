// =====================================================================
// DỮ LIỆU LỚP HỌC A.C.T ACADEMY 2027
// Sửa nội dung lớp học ở file này. Giao diện tự cập nhật theo.
//
// Mỗi lớp trong CLASSES có các trường:
//   id       mã duy nhất, viết thường không dấu (dùng làm đường dẫn #id)
//   code     tên ngắn (ACT 1, ACT Onset…)      name   tên tiếng Việt
//   en       tên tiếng Anh / phụ đề             group  path | program | workshop | skill | crew
//   aud      adult | kids                       status has (đang có) | new (mới 2027)
//   short    1 câu giới thiệu                   who    dành cho ai
//   pre      điều kiện đầu vào                  dur    thời lượng
//   outcome  câu "học xong bạn sẽ…" ngắn        learn  [] danh sách kết quả học
//   take     [] mang về                         pass   tiêu chí đạt
//   add2027  [] bổ sung năm 2027 (tuỳ chọn)     note   ghi chú (tuỳ chọn)
//   sessions [] giáo trình: { t:'Buổi 1', title, items:[...] }
//                         hoặc { t, title, parts:[{ k:'Mục', v:[...] }] }
// Lớp kỹ năng dùng hàm K(...) (nhóm A–E trong CATS),
// lớp ê-kíp dùng hàm C(...) (nhóm X1–X3 trong CREWCATS).
// Lớp group path/program/workshop/school phải được thêm id vào PAGES trong js/app.js.
// =====================================================================
const S = (t, title, items) => ({ t, title, items });
const CLASSES = [
  // ===== LỘ TRÌNH CHÍNH · NGƯỜI LỚN =====
  {
    id: 'act-0', code: 'ACT 0', name: 'Đánh giá và xếp lộ trình', en: 'Assessment', group: 'path', aud: 'adult', status: 'new',
    short: 'Một buổi để giảng viên nhận xét năng lực và chọn lộ trình phù hợp cho bạn.',
    who: 'Người mới, chưa biết nên bắt đầu từ đâu; người từng học diễn ở nơi khác.',
    pre: 'Không cần kinh nghiệm', dur: '1 buổi (khoảng 3 giờ)',
    outcome: 'Biết mình đang ở đâu và nên bắt đầu lộ trình từ đâu, kèm lớp kỹ năng nên học thêm.',
    take: ['Clip "take 0" để so sánh sau này', 'Phiếu nhận xét của giảng viên', 'Đề xuất lộ trình cá nhân'],
    pass: 'Không chấm đạt/không đạt; kết quả là lộ trình được đề xuất.',
    sessions: [
      S('Phần 1', 'Làm quen và khởi động', ['Giới thiệu phương pháp A.C.T', 'Bài thả lỏng cơ thể, hơi thở, phản xạ']),
      S('Phần 2', 'Quay "take 0"', ['Đọc một đoạn độc thoại ngắn trước máy quay', 'Một bài ứng biến tình huống']),
      S('Phần 3', 'Nhận xét 1–1', ['Giảng viên nhận xét kỹ năng, mục tiêu, mức cam kết', 'Điền phiếu nhận xét theo mẫu chung']),
      S('Phần 4', 'Tư vấn lộ trình', ['Đề xuất lộ trình phù hợp', 'Gợi ý lớp kỹ năng nên học kèm'])
    ]
  },
  // ===== ACT 1–4: giáo trình chính thức, lấy từ slide bài giảng 2026, biên tập nhẹ =====
  {
    id: 'act-1', code: 'ACT 1', name: 'Kỹ thuật diễn xuất', en: 'Acting Techniques · Nền tảng', group: 'path', aud: 'adult', status: 'has', src: 'official',
    short: 'Phương pháp A.C.T: suy nghĩ có chủ ý, lắng nghe và phản ứng, 10 công cụ phân tích cảnh phim.',
    who: 'Người muốn theo nghề diễn viên, đã qua ACT 0.', pre: 'Qua ACT 0', dur: '9 buổi: 7 bài giảng và trình diễn cuối khóa',
    outcome: 'Diễn một cảnh 2 người trước máy quay một cách tự nhiên, không gồng, không "đọc thuộc lòng".',
    learn: ['Diễn một cảnh 2 người dài 2–3 phút trước máy quay một cách tự nhiên.', 'Lắng nghe và phản ứng với bạn diễn, thay vì chờ tới lượt thoại của mình.', 'Tự phân tích một cảnh bất kỳ bằng 10 công cụ A.C.T.', 'Tự quay một self-tape đạt chuẩn cơ bản: khung hình, ánh sáng, âm thanh, slate.'],
    take: ['Clip trước / sau khóa', 'Hồ sơ cơ bản trên dienvienvn.com', 'Bài phân tích cảnh theo 10 công cụ'],
    pass: 'Đạt rubric ACT 1 (tự nhiên, lắng nghe, rõ mục tiêu, giọng, self-tape) và nộp đủ bài phân tích cảnh.',
    add2027: ['Buổi 1: chị Kathy mở lớp.', 'Buổi 3: internal casting 15 phút với chị Kathy.', 'Cuối khóa: hướng dẫn lập hồ sơ dienvienvn.com.'],
    sessions: [
      { t: 'Bài 1', title: 'Sức mạnh của suy nghĩ', parts: [
        { k: 'Thảo luận', v: ['Khóa học dạy gì: phương pháp A.C.T, kỹ thuật diễn xuất, cách tự tin để làm chủ vai diễn.', 'Vì sao cần kỹ thuật diễn xuất: tiếng nói chung, tính nhất quán, cộng đồng, hợp tác, tự tin, tôn trọng.'] },
        { k: 'Khởi động', v: ['Cơ thể, giọng nói, tâm trí.', 'Bài tập đôi "Kết nối qua ý nghĩ": kể một chuyện vui và một chuyện buồn cho bạn diễn chỉ bằng suy nghĩ (2 take).'] },
        { k: 'Bài giảng', v: ['Suy nghĩ và câu thoại; phản ứng hay kể chuyện. Chúng ta không thể giấu suy nghĩ.', 'Suy nghĩ có chủ ý, cốt lõi của phương pháp A.C.T: khởi đầu → cảm xúc → lắng nghe → hiện hoặc ẩn → phản ứng qua giọng nói, cử chỉ, thoại và hành động.', 'Nghệ thuật phản chiếu cuộc sống: mục tiêu tốt và lắng nghe tạo nên một cảnh phim hấp dẫn, cũng như một cuộc trò chuyện hấp dẫn.', 'Lợi ích của phương pháp A.C.T với diễn viên và với cuộc sống.'] },
        { k: 'Thực hành', v: ['Viết ra 5 cảm xúc hiện có.', 'Ngồi vòng tròn, lần lượt nói lớn suy nghĩ đầu tiên trong đầu cho người kế bên.'] },
        { k: 'Bài tập về nhà', v: ['Ghi lại suy nghĩ trong ngày, nộp một suy nghĩ cho buổi sau.', 'Chọn một cảnh phim nhiều cảm xúc và không thoại, xem 4 lần, viết lý do vì sao đây là cảnh hay.'] }
      ] },
      { t: 'Bài 2', title: 'Cảm xúc theo yêu cầu', parts: [
        { k: 'Khởi động', v: ['Thể hiện một cảm xúc theo yêu cầu của giảng viên: tán tỉnh, buồn, giận dữ, yêu thương, chiến thắng, trả thù, hi vọng, hổ thẹn.'] },
        { k: 'Bài giảng', v: ['Ai cũng có cảm xúc, nhưng không phải cảm xúc nào cũng thú vị để xem. Muốn đánh thức cảm xúc người xem, phải biết kể chuyện.', '8 bước kể chuyện bằng cảm xúc: cảm xúc khởi nguồn (ngược với cảm xúc cần thể hiện) → không gian → đối tượng → sự kiện A, B, C → phản ứng → đấu tranh → cao trào cảm xúc theo yêu cầu → phản ứng với cao trào.'] },
        { k: 'Thực hành', v: ['Biểu diễn trước ống kính một hành trình cảm xúc theo 8 bước.'] },
        { k: 'Bài tập về nhà', v: ['Cảnh 1A "Hồn papa da con gái": chọn vai Nhung hoặc Hải, học thuộc để diễn tại lớp.', 'Xem và phân tích một cảnh phim nhiều cảm xúc, không thoại.'] }
      ] },
      { t: 'Bài 3', title: 'Phản ứng dưới thoại: sáng tạo câu chuyện ngầm', parts: [
        { k: 'Ôn tập', v: ['4 lớp của một cảnh: lắng nghe, suy nghĩ, cảm xúc, thoại.', 'Diễn lại cảnh 1A và tự nhận xét lần diễn đầu tiên.'] },
        { k: 'Bài giảng', v: ['Trình diễn độc thoại hoặc diễn thuyết: mục tiêu (muốn khán giả nhận được gì), trở ngại, mối quan hệ (khán giả là ai), bức tường số 4.', 'Sáng tạo chủ ý: liệt kê các chủ ý (để khen, để mạnh mẽ, để đồng cảm...) rồi đặt giấy xuống, quay lại kịch bản.', 'Kết nối với bạn diễn: chuẩn bị chỉ chiếm 50%, 50% còn lại đến từ phản ứng với bạn diễn.', '4 bước trình diễn và thể hiện cảm xúc A.C.T.'] },
        { k: 'Thực hành', v: ['Diễn độc thoại trong phim với chủ ý cảm xúc, lấy first take.'] },
        { k: 'Bài tập về nhà', v: ['Nhận cảnh 1B (Kiệt và Anne, phim Âm Mưu Giày Gót Nhọn), viết suy nghĩ và phản ứng mà bạn diễn có thể có.', 'Xem một đoạn phim có thoại, viết lại suy nghĩ của nhân vật.'] }
      ] },
      { t: 'Bài 4', title: 'Lắng nghe và phản ứng', parts: [
        { k: 'Khởi động', v: ['Bài tập Meisner: chọn một từ, nói và phản ứng với bạn diễn.'] },
        { k: 'Bài giảng', v: ['Diễn cảnh hai người: thoại → suy nghĩ có chủ ý → cảm xúc → phản ứng, qua lại giữa A và B.', 'Phân tích cảnh Kiệt và Anne: mục tiêu là điều mình muốn đạt được từ nhân vật kia, không phải một suy nghĩ hay cảm giác; mục tiêu tương phản tạo mâu thuẫn.', 'Chủ ý mạnh tác động mạnh hơn ("để tát vào mặt" mạnh hơn "để giận").', 'Suy nghĩ ngắn, trực tiếp, mang nghĩa khác với câu thoại.'] },
        { k: 'Thực hành', v: ['Phân tích kịch bản, viết phản ứng và suy nghĩ của nhân vật, diễn như một buổi thử vai (bạn diễn đứng sau máy).', 'Tự hỏi: bao nhiêu phần trăm đến từ chuẩn bị, bao nhiêu từ lắng nghe bạn diễn?'] },
        { k: 'Bài tập về nhà', v: ['Tự tập và quay lại phần diễn, áp dụng mục tiêu, chủ ý, suy nghĩ, quan hệ và phản ứng.'] }
      ] },
      { t: 'Bài 5', title: 'Phân tích cảnh phim: 10 công cụ A.C.T', parts: [
        { k: 'Khởi động', v: ['Các công cụ của diễn viên: cơ thể, giọng nói, tư duy, cảm xúc, phản ứng.'] },
        { k: 'Bài giảng', v: ['Ứng tác: luôn chấp nhận, rồi chọn thêm vào hay từ chối; diễn lớn, táo bạo, rõ ràng.', 'Mẹo diễn phim hài: nhịp điệu, biểu hiện nhiều hơn che giấu, biến chuyển chủ ý và cảm xúc.', '10 công cụ phân tích cảnh phim: thắng hay thua · khởi đầu và kết thúc · mục tiêu · chủ ý · trở ngại · quan hệ với nhân vật khác và không gian · vật dụng mang ý nghĩa · hồi tưởng, tưởng tượng · bức tường số 4 · khoảnh khắc trước cảnh.', 'Áp dụng cả 10 công cụ vào cảnh Kiệt và Anne.', 'Mục tiêu sau cùng: diễn tự nhiên như hành động vô thức, nhờ luyện suy nghĩ có chủ ý thường xuyên.'] },
        { k: 'Bài tập về nhà', v: ['Đọc cảnh phim Chị Chị Em Em, áp dụng 10 công cụ, viết ra suy nghĩ và chủ ý.'] }
      ] },
      { t: 'Bài 6', title: 'Hài kịch và chính kịch', parts: [
        { k: 'Thảo luận', v: ['Cảnh Chị Chị Em Em và bảng thực hành 10 công cụ.'] },
        { k: 'Thực hành', v: ['Trình diễn trước ống kính, bạn diễn đứng sau máy.'] },
        { k: 'Bài giảng', v: ['Những lưu ý khi diễn cảnh hài và cảnh chính kịch; ứng tác; mẹo diễn comedy và drama.', 'Phản ứng dưới thoại trong cảnh Huy và Kim (Chị Chị Em Em).'] },
        { k: 'Bài tập về nhà', v: ['Chọn bạn diễn, phân tích và tập phân cảnh Chị Chị Em Em với phản ứng cơ thể và blocking.'] }
      ] },
      { t: 'Bài 7', title: 'Giọng nói và hình thể', parts: [
        { k: 'Thực hành', v: ['Diễn lại phân cảnh đã tập.'] },
        { k: 'Bài giảng', v: ['Ôn 10 công cụ và phương pháp suy nghĩ có chủ ý.', 'Phân tích cử chỉ cơ thể và giọng nói của từng nhân vật; thể hiện chủ ý và cảm xúc qua giọng nói và cử chỉ.'] },
        { k: 'Bài tập về nhà', v: ['Nhận phân đoạn mới cho buổi trình diễn cuối khóa, chuẩn bị bằng các công cụ đã học.'] }
      ] },
      { t: 'Cuối khóa', title: 'Trình diễn cuối khóa', parts: [
        { k: 'Nội dung', v: ['Diễn phân đoạn cuối khóa trước khách mời, quay clip "sau khóa" để so với clip đầu khóa.'] }
      ] }
    ]
  },
  {
    id: 'act-2', code: 'ACT 2', name: 'Trình diễn cảm xúc', en: 'Emotional Performance · Cảm xúc', group: 'path', aud: 'adult', status: 'has', src: 'official',
    short: 'Cảnh cãi nhau và khóc, cảnh hôn, cảnh đấu tranh: cảm xúc thật, an toàn, giữ được qua nhiều take.',
    who: 'Học viên đã hoàn thành ACT 1.', pre: 'Hoàn thành ACT 1', dur: '9 buổi, 3 bài giảng chính ở buổi 1, 4 và 7',
    outcome: 'Có cảm xúc thật theo yêu cầu và giữ được qua nhiều take, kể cả trong cảnh thân mật và cảnh đấu tranh.',
    learn: ['Đạt cảm xúc theo yêu cầu (khóc, giận, sợ, hạnh phúc) với thời gian chuẩn bị ngắn.', 'Giữ cảm xúc ổn định qua nhiều take liên tiếp.', 'Diễn cảnh cãi nhau, cảnh thân mật và cảnh đấu tranh an toàn, chuyên nghiệp.', 'Tạo chemistry nhanh với bạn diễn mới gặp.'],
    take: ['Clip một cảnh đỉnh cảm xúc (chính kịch)', 'Clip một cảnh đôi có chemistry'],
    pass: 'Giữ được cảm xúc ở 3 take liên tiếp; hoàn thành cảnh đôi đúng quy tắc an toàn.',
    sessions: [
      { t: 'Buổi 1', title: 'Cảnh cãi nhau và khóc', parts: [
        { k: 'Ôn tập', v: ['Phương pháp suy nghĩ có chủ ý, diễn cảnh hai người, 10 công cụ phân tích cảnh phim.'] },
        { k: 'Bài giảng', v: ['Áp dụng 10 công cụ vào cảnh Mia và Sebastian (La La Land); xem và phân tích Marriage Story, Legally Blonde.', 'Các bước tăng cảm xúc trong cảnh; ôn 8 bước kể chuyện bằng cảm xúc.', 'Xây dựng ý nghĩa và câu chuyện ẩn chứa: tạo cảm xúc rồi che giấu; quá trình che giấu đẩy cảm xúc lên cao trào.', 'Đánh dấu từ khóa cảm xúc trong kịch bản: đau đớn, tổn thương, hối tiếc, xấu hổ, buồn bã.', 'Nhận diện cảm xúc bước ngoặt: nhân vật bị tấn công ở đâu và tấn công lại khi nào.', 'Tổn thương của nhân vật (ước mơ và bất an, điểm mạnh và điểm yếu) và tổn thương của mối quan hệ.', 'Vòng cung cảm xúc nhân vật: từng nhịp hiện và ẩn.'] },
        { k: 'Bài tập về nhà', v: ['Nhận cảnh phim để tập cho buổi sau.'] }
      ] },
      { t: 'Buổi 4', title: 'Cảnh hôn', parts: [
        { k: 'Khởi động', v: ['Khởi động cơ thể, suy nghĩ nhân vật; bài tập đôi với mục tiêu, chủ ý, trở ngại.'] },
        { k: 'Bài giảng', v: ['Thoải mái trong suy nghĩ để thả lỏng cảm xúc: dành suy nghĩ cho từng phản ứng và từng giác quan.', 'Vòng cung cảm xúc xây dựng chemistry: mới gặp, thử thách, hứa hẹn...', 'Xem và phân tích The Ugly Truth, Meet Joe Black.', 'Thả lỏng cơ thể: tiếp xúc, không gian an toàn, tin tưởng và thiết lập ranh giới.', 'Vượt qua sự e thẹn; nhịp điệu của nụ hôn (kissing choreography): mỗi hành động là một suy nghĩ, một chủ ý, một cảm xúc.'] }
      ] },
      { t: 'Buổi 7', title: 'Cảnh đấu tranh: cảm xúc giận dữ', parts: [
        { k: 'Khởi động', v: ['Cơ thể: tấn công và phòng thủ; giọng nói theo từng cảm xúc.', 'Bài tập đôi: tấn công 3 lần, phản ứng 3 cách khác nhau, rồi đổi vai.'] },
        { k: 'Bài giảng', v: ['Vòng cung cảm xúc giận dữ: tìm gốc rễ của cuộc đấu tranh.', 'Tạo quá khứ của nỗi đau trong tiểu sử nhân vật; phát triển cảm xúc đối lập (bị người thân và người lạ tấn công).', 'Xem và phân tích The Talented Mr. Ripley, Bridesmaids, Miss Congeniality.', 'Chủ ý kịch tính (tấn công, làm tổn thương, trả thù) và chủ ý hài (tấn công, làm tổn thương, đầu hàng).', 'Ba cấp độ phản ứng: tiến lên, bất động, lùi lại; nhịp điệu của đấu tranh.'] },
        { k: 'Thực hành', v: ['Chọn bạn diễn, dựng 3 bước hình thể trước mỗi cảnh đánh nhau.'] },
        { k: 'Bài tập về nhà', v: ['Phân tích và tập cùng bạn diễn phân cảnh đánh nhau đã chọn.'] }
      ] },
      { t: 'Các buổi còn lại', title: 'Tập, quay cảnh và trình diễn cuối khóa', parts: [
        { k: 'Nội dung', v: ['Tập và quay các cảnh đã giao với giảng viên; trình diễn cuối khóa và quay clip cảm xúc cho showreel.'] }
      ] }
    ]
  },
  {
    id: 'act-3', code: 'ACT 3', name: 'Xây dựng nhân vật', en: 'Character Building · Nhân vật', group: 'path', aud: 'adult', status: 'has', src: 'official',
    short: 'Học trên kịch bản phim Sức Bật Trái Tim: chủ đề, cấu trúc 3 hồi, động cơ, hồ sơ, giọng và dáng của nhân vật.',
    who: 'Học viên đã hoàn thành ACT 2.', pre: 'Hoàn thành ACT 2', dur: '9 buổi, 4 bài giảng chính',
    outcome: 'Hóa thân một nhân vật khác xa chính mình, từ động cơ bên trong đến giọng nói và dáng đi.',
    learn: ['Đọc một kịch bản dài, nắm cấu trúc 3 hồi và vị trí nhân vật mình trong câu chuyện.', 'Xây hồ sơ nhân vật: động cơ, tổn thương, bí mật, sơ đồ quan hệ.', 'Tạo giọng nói, dáng đi, cử chỉ riêng cho một nhân vật khác xa bản thân.'],
    take: ['2 clip hai nhân vật đối lập (một hài, một chính kịch)', 'Hồ sơ nhân vật mẫu'],
    pass: 'Hai clip khác biệt rõ về giọng, dáng và nhịp; trình bày được động cơ nhân vật trước lớp.',
    sessions: [
      { t: 'Bài 1', title: 'Chủ đề và cấu trúc kịch bản', parts: [
        { k: 'Ôn tập', v: ['ACT 1: phương pháp A.C.T, 10 công cụ, nhịp điệu hài và chính kịch.', 'ACT 2: chemistry với bạn diễn, cảnh khóc và giận dữ, vòng cung cảm xúc, tổn thương quá khứ, đánh dấu từ khóa.'] },
        { k: 'Bài giảng', v: ['Phân tích kịch bản cho diễn viên: chủ đề mà đạo diễn muốn thể hiện.', 'Cấu trúc kịch bản 3 hồi: hồi 1, hồi 2a, hồi 2b, hồi 3 với các nhịp hình đầu, biến cố, chuyển hồi, trung điểm, mất trắng, hồi kết, hình kết.', 'Làm rõ chủ đề kịch bản Sức Bật Trái Tim: "gánh nặng của truyền thống", "sức bật đến từ tình thương".', 'Động cơ cảm xúc của nhân vật: cái gì, như thế nào, tại sao.'] }
      ] },
      { t: 'Bài 2', title: 'Động cơ nhân vật', parts: [
        { k: 'Bài giảng', v: ['Cấu trúc 3 hồi của phim Sức Bật Trái Tim theo từng nhịp.', 'Quan hệ giữa nhân vật và không gian: thế giới của từng nhân vật.', 'Thể loại phim và phong cách diễn xuất: thống nhất với đạo diễn.', 'Phân tích động cơ nhân vật: cái gì có trong kịch bản, nhân vật thể hiện như thế nào, và tại sao; biểu đồ động cơ theo quan hệ hỗ trợ, kinh tế, quan hệ chính, sự nghiệp.', 'Liên hệ chủ đề của nhân vật với chủ đề kịch bản.'] },
        { k: 'Thực hành', v: ['Điền và trình bày biểu đồ động cơ cảm xúc nhân vật.'] },
        { k: 'Bài tập về nhà', v: ['Đọc lại kịch bản, chỉnh sửa động cơ cảm xúc của nhân vật.'] }
      ] },
      { t: 'Bài 3', title: 'Hồ sơ và chiều sâu nhân vật', parts: [
        { k: 'Bài giảng', v: ['Sáng tạo tiểu sử nhân vật và tổn thương thời thơ ấu.', 'Tính cách, tác động cảm xúc (điều gì làm nhân vật giận nhất, buồn nhất), nội tâm (ước mơ, nỗi sợ), thể chất.', 'Tóm tắt nhân vật trong một câu: "Thế giới sẽ hoàn hảo nếu tôi có thể...".', 'Sơ đồ quan hệ nhân vật: nhân vật nghĩ và cảm thấy gì về từng người.', 'Dáng đi, chuyển động cơ thể (bất an và tự tin); giọng nói (biên độ, độ sâu, giọng địa phương).', 'Nghiên cứu vai của Meryl Streep và Eddie Redmayne.'] },
        { k: 'Thực hành', v: ['Trình bày bảng "như thế nào" và "tại sao" của nhân vật.'] },
        { k: 'Bài tập về nhà', v: ['Hoàn thành sơ đồ quan hệ, chỉnh tổn thương thời thơ ấu, xây giọng và dáng nhân vật.'] }
      ] },
      { t: 'Bài 4', title: 'Vẻ ngoài của nhân vật', parts: [
        { k: 'Thảo luận', v: ['Học viên trình bày tiểu sử nhân vật.'] },
        { k: 'Bài giảng', v: ['Giọng nói và cơ thể của nhân vật; dáng đi và chuyển động.', 'Nghiên cứu vai: Meryl Streep (Out of Africa), Christian Bale (American Psycho), Jonathan Rhys Meyers (Match Point).'] },
        { k: 'Thực hành', v: ['Từng cặp diễn trang đầu phân cảnh được giao, chú ý giọng nói và hình thể.'] },
        { k: 'Bài tập về nhà', v: ['Tự đánh giá giọng nói và chuyển động của nhân vật đã đúng chưa, chỗ nào cần chỉnh.'] }
      ] },
      { t: 'Các buổi còn lại', title: 'Tập, quay hai nhân vật đối lập và trình diễn cuối khóa', parts: [
        { k: 'Nội dung', v: ['Tập và quay 2 clip nhân vật đối lập; trình diễn cuối khóa.'] }
      ] }
    ]
  },
  {
    id: 'act-4', code: 'ACT 4', name: 'Kỹ thuật diễn xuất hình thể', en: 'Physical Performance · Hình thể', group: 'path', aud: 'adult', status: 'has', src: 'official',
    short: 'Học trên kịch bản Âm Mưu Giày Gót Nhọn: 8 kiểu nhân vật hài, thoại và đạo cụ, blocking, montage không thoại, casting.',
    who: 'Học viên đã hoàn thành ACT 3.', pre: 'Hoàn thành ACT 3', dur: '9 buổi, 6 bài giảng (A–F)',
    outcome: 'Kể chuyện bằng cơ thể, đạo cụ và di chuyển; diễn theo blocking của đạo diễn và đi casting trước ống kính.',
    learn: ['Dùng cơ thể để làm rõ và đẩy mạnh chủ ý cảm xúc, kể cả khi không có thoại.', 'Diễn 8 kiểu nhân vật hài và giữ hình thể nhân vật nhất quán.', 'Dùng thoại và đạo cụ cùng lúc mà vẫn tự nhiên.', 'Diễn theo blocking và biên đạo của đạo diễn, kể cả cảnh montage không thoại.'],
    take: ['Clip cảnh hài có đạo cụ', 'Clip cảnh không thoại'],
    pass: 'Giữ đúng blocking và hình thể nhất quán qua nhiều take; người xem hiểu câu chuyện của cảnh không thoại.',
    sessions: [
      { t: 'Bài A', title: 'Ôn tập và giới thiệu ACT 4', parts: [
        { k: 'Ôn tập', v: ['ACT 1: lắng nghe, phản hồi, thể hiện để hiểu bản thân; ACT 2: trình diễn cảm xúc; ACT 3: xây dựng nhân vật.'] },
        { k: 'Bài giảng', v: ['ACT 4 tập trung vào biểu diễn hình thể và thể hiện ra bên ngoài.', 'Cảm xúc chủ ý trong cảnh hài lãng mạn; sáng tạo hành động thể hiện chủ ý cảm xúc.', 'Vì sao chuyển động cơ thể thu hút người xem: suy nghĩ và chủ ý được hiện hoặc ẩn qua cơ thể.', 'Xem và thảo luận: cử chỉ, tư thế, bước đi, giọng nói của nhân vật trong Legally Blonde.', 'Sáng tạo hình thể mới cho nhân vật: dáng đi, tư thế, nguồn năng lượng.'] },
        { k: 'Bài tập về nhà', v: ['Đọc kịch bản Âm Mưu Giày Gót Nhọn, chia cấu trúc 3 hồi.'] }
      ] },
      { t: 'Bài B', title: '8 kiểu nhân vật trong phim hài', parts: [
        { k: 'Thảo luận', v: ['Cấu trúc 3 hồi của Âm Mưu Giày Gót Nhọn.'] },
        { k: 'Bài giảng', v: ['Động cơ nhân vật và sơ đồ quan hệ của Ann, Kiệt, Danny.', '8 kiểu nhân vật hài (Scott Sedita), minh họa qua phim Friends và Âm Mưu Giày Gót Nhọn: người có lý trí, kẻ thất bại đáng yêu, người thông minh logic, công chúa hồn nhiên, người thu hút phụ nữ, người mê vật chất, người có thế giới riêng, kẻ khốn.', 'Phân tích từng cặp nhân vật với Ann.', 'Giọng nói nhân vật; 6 bước sáng tạo hình thể nhân vật trong phân cảnh hài.'] },
        { k: 'Bài tập về nhà', v: ['Chỉnh động cơ cảm xúc và tạo hình thể nhân vật dựa trên cảm xúc.'] }
      ] },
      { t: 'Bài C1', title: 'Cử chỉ nhân vật với thoại và đạo cụ', parts: [
        { k: 'Bài giảng', v: ['Tìm cảm xúc thắng hoặc thua của cảnh; nhắm mắt hình dung cơ thể nhân vật.', 'Xác định mục tiêu và trở ngại; thiết lập sự đối lập giữa các nhân vật (quyền lực và yếu thế, đứng im và chuyển động).', '6 bước sáng tạo hình thể nhân vật trong phim hài; 10 mẹo diễn hài A.C.T (yes and, nhịp 3, nhất quán hình thể...).', 'Xem và thảo luận: The Devil Wears Prada, When Harry Met Sally.'] },
        { k: 'Thực hành', v: ['Sáng tạo hình thể trong cử chỉ và tương tác với đạo cụ theo nghề nghiệp và tình huống của nhân vật.'] }
      ] },
      { t: 'Bài C2', title: 'Thoại và đạo cụ: phân tích cảnh', parts: [
        { k: 'Thực hành', v: ['Cảnh Ann và Kiệt trong bếp: thiết lập mục tiêu, trở ngại; chia cảnh thành các phân đoạn A, B, C, D.', 'Cảnh Ann gọi điện cho Danny: chia phân đoạn, tìm ai thắng ai thua ở đầu và cuối cảnh.'] }
      ] },
      { t: 'Bài D', title: 'Diễn theo blocking và biên đạo', parts: [
        { k: 'Bài giảng', v: ['Nghe theo đường dây và biên đạo của đạo diễn; vẫn giữ mục tiêu, trở ngại và cảm xúc trong từng di chuyển.', 'Xem phim và thảo luận.'] },
        { k: 'Thực hành', v: ['Cảnh Ann và Kiệt video chat; cảnh Danny đón Ann bằng xe máy ở sân bay: chia phần, đánh dấu nhịp cảm xúc (+) và (−).'] }
      ] },
      { t: 'Bài E', title: 'Montage không thoại', parts: [
        { k: 'Bài giảng', v: ['Đọc kỹ từng chữ mô tả trong kịch bản; chủ ý cảm xúc đủ mạnh thì cử chỉ sẽ tự nhiên.', 'Thiết lập cử chỉ nhân vật: dáng đi, chọn nhạc nền cho nhân vật.'] },
        { k: 'Thực hành', v: ['Cảnh Ann và Danny ở buổi trình diễn thời trang; cảnh Ann giả dạng vào tiệc của Kiệt.'] }
      ] },
      { t: 'Bài F', title: 'Casting trước ống kính', parts: [
        { k: 'Bài giảng', v: ['Casting là gì, đạo diễn tìm gì; quy trình casting từ nộp hồ sơ đến nhận lời mời; casting trực tiếp và online.', 'Chuẩn bị cảnh: nhân vật là ai, phân tích bằng công cụ.', 'Ấn tượng đầu tiên trước ê-kíp; giới thiệu bản thân, góc mặt và profile (slate).', 'Casting với trợ diễn; 10 kỹ thuật casting trước ống kính: điểm nhìn, tưởng tượng và phản hồi, chứng minh mình là nhân vật, chuyển động có chủ ý.', 'Nắm bắt yêu cầu thêm hoặc thay đổi của đạo diễn; làm gì sau khi diễn xong.'] },
        { k: 'Thực hành', v: ['Tự giới thiệu và diễn casting trước máy quay.'] }
      ] },
      { t: 'Cuối khóa', title: 'Quay clip hình thể và trình diễn cuối khóa', parts: [
        { k: 'Nội dung', v: ['Quay 2 clip hình thể cho showreel; trình diễn cuối khóa; giới thiệu ACT Onset.'] }
      ] }
    ]
  },
  {
    id: 'act-onset', code: 'ACT Onset', name: 'Thực chiến trên set', en: 'On-set Practicum', group: 'path', aud: 'adult', status: 'has',
    short: 'Khóa cố định: đóng một phim ngắn thật cùng ê-kíp chuyên nghiệp, công chiếu và ACT Awards.',
    who: 'Học viên đã hoàn thành ACT 4.', pre: 'Hoàn thành ACT 4 và lớp Safe Set & De-roling', dur: 'Theo dự án phim (khoảng 6 tuần)',
    outcome: 'Đi set và đi casting như diễn viên chuyên nghiệp: đứng đúng mark, giữ continuity, phối hợp với mọi bộ phận trong đoàn.',
    take: ['Vai diễn có tên trong credit của phim ngắn công chiếu', 'Showreel 60–90 giây', 'Gặp đạo diễn, nhà sản xuất, agency tại buổi công chiếu'],
    pass: 'Vượt buổi casting thử với người chấm từ bên ngoài; hoàn thành ngày quay đúng yêu cầu của ê-kíp.',
    sessions: [
      S('Tuần 1', 'Casting nâng cao', ['Chuẩn bị sides trong 24 giờ, slate', 'Casting trực tiếp với trợ diễn, nhận chỉnh sửa tại chỗ']),
      S('Tuần 2', 'Casting dự án phim', ['Casting vai cho phim ngắn của khóa', 'Người chấm từ bên ngoài']),
      S('Tuần 3', 'Làm việc với ê-kíp', ['Vai trò đạo diễn, AD, DOP, âm thanh, hóa trang, phục trang, thư ký trường quay', 'Đọc call sheet']),
      S('Tuần 4', 'Tập với đạo diễn dự án', ['Đọc kịch bản, phân tích vai', 'Tập cảnh và blocking']),
      S('Tuần 5', 'Ngày quay', ['Marks, continuity, eyeline, cỡ cảnh', 'Quay cùng ê-kíp chuyên nghiệp']),
      S('Tuần 6', 'Quy trình nghề', ['Cát-xê, hợp đồng, làm việc với quản lý', 'Cắt showreel']),
      S('Sự kiện', 'Công chiếu và ACT Awards', ['Công chiếu phim trước agency, báo chí', 'Đêm vinh danh ACT Awards'])
    ]
  },
  // ===== CHƯƠNG TRÌNH =====
  {
    id: 'industry', code: 'Industry', name: 'ACT Industry Program', en: 'Conservatory 1 năm', group: 'program', aud: 'adult', status: 'new',
    short: 'Trọn gói 1 năm cho người theo nghề: học nghề, thực chiến, hành nghề.',
    who: 'Người từ 18 tuổi xác định theo nghề diễn nghiêm túc.', pre: 'Qua ACT 0', dur: '1 năm',
    outcome: 'Đi hết ACT 1–4, các lớp kỹ năng nghề chính và tốt nghiệp bằng một vai trong phim ACT Onset.',
    take: ['Showreel cá nhân chuẩn nghề', 'Đủ bộ 13 huy hiệu kỹ năng', 'Hồ sơ chuyên nghiệp trên dienvienvn.com'],
    pass: 'Hoàn thành các cấp và dự án ACT Onset.',
    sessions: [
      S('Quý 1', 'Nền tảng', ['ACT 1 · Nền tảng', 'Script Analysis Lab', 'Audition & Self-Tape Mastery']),
      S('Quý 2', 'Cảm xúc và nhân vật', ['ACT 2 · Cảm xúc', 'Safe Set & De-roling', 'ACT 3 · Nhân vật']),
      S('Quý 3', 'Hình thể và trường quay', ['ACT 4 · Diễn xuất hình thể', 'On-Camera Mechanics', 'On-Set Survival & Crew Etiquette']),
      S('Quý 4', 'Thực chiến', ['ACT Onset: dự án phim tốt nghiệp', 'Công chiếu và ACT Awards'])
    ],
    note: 'Lab Script Analysis, On-Camera Mechanics, Safe Set & De-roling dự kiến hợp tác cùng KAT (Kaity Nguyễn · Co-IP Labs).'
  },
  {
    id: 'ssc', code: 'SSC', name: 'Scene Study Club', en: 'Tập cảnh phim cùng người làm phim', group: 'program', aud: 'adult', status: 'has',
    short: 'Mỗi tuần một diễn viên hoặc đạo diễn đang làm nghề dẫn lớp, trên chính cảnh phim của họ.',
    who: 'Học viên A.C.T (thường sau ACT 2) và diễn viên bên ngoài đã có nền tảng.', pre: 'Cần chốt', dur: '5 tuần',
    outcome: 'Hiểu cách người làm phim làm việc với một cảnh cụ thể và được chính họ góp ý.',
    take: ['Cảnh diễn được khách mời góp ý', 'Quan hệ với người trong nghề'],
    pass: 'Tham gia đủ các buổi và diễn cảnh cuối khóa.',
    sessions: [
      S('Tuần 1', 'Khách mời 1', ['Xem cảnh gốc, khách mời chia sẻ cách làm', 'Học viên diễn, nhận góp ý trực tiếp']),
      S('Tuần 2', 'Khách mời 2', ['Cảnh trong phim của khách mời', 'Diễn và góp ý']),
      S('Tuần 3', 'Khách mời 3', ['Cảnh trong phim của khách mời', 'Diễn và góp ý']),
      S('Tuần 4', 'Khách mời 4', ['Cảnh trong phim của khách mời', 'Diễn và góp ý']),
      S('Tuần 5', 'Diễn cảnh cuối khóa', ['Diễn trước khách mời', 'Trao đổi định hướng nghề'])
    ],
    note: 'Khách mời mỗi kỳ chọn từ danh sách khoảng 80 đạo diễn, diễn viên, nhà sản xuất; ưu tiên người có phim 2024–2026.'
  },
  {
    id: 'fellowship', code: 'Fellowship', name: 'ACT Fellowship', en: 'Đào tạo giảng viên kế cận', group: 'program', aud: 'adult', status: 'new',
    short: 'Đào tạo thế hệ giảng viên kế cận từ chính học viên A.C.T.',
    who: 'Diễn viên đã đi qua hành trình A.C.T, tâm huyết với việc truyền nghề, được giảng viên chính giới thiệu.', pre: 'Hoàn thành ACT 1–4 và đã có sản phẩm thực tế (điện ảnh)', dur: 'Theo lộ trình',
    outcome: 'Dạy được theo đúng phương pháp và chuẩn giảng dạy A.C.T.',
    take: ['Chứng nhận giảng viên A.C.T'],
    pass: 'Được đánh giá theo bộ giáo án và rubric chung.',
    sessions: [
      S('Bước 1', 'Trợ giảng', ['Trợ giảng 1–2 khóa', 'Học bộ giáo án chuẩn']),
      S('Bước 2', 'Dạy workshop và ACT 0', ['Đứng lớp workshop', 'Đánh giá đầu vào ACT 0']),
      S('Bước 3', 'Đứng lớp ACT 1', ['Giảng viên chính dự giờ', 'Đánh giá theo rubric'])
    ]
  },
  // ===== TRẺ EM =====
  {
    id: 'school', code: 'School', name: 'ACT School Pathway', en: '12–17 tuổi', group: 'program', aud: 'kids', status: 'new',
    short: 'Học sinh THCS, THPT tự tin trước ống kính trong một môi trường an toàn, cùng đối tác JMC và AIM.',
    who: 'Học sinh 12–17 tuổi; phụ huynh là người quyết định và đồng hành.', pre: 'Không cần kinh nghiệm', dur: 'Theo học kỳ, học cuối tuần',
    outcome: 'Tự tin, biểu đạt tốt, giao tiếp và thuyết trình; diễn tự nhiên trước ống kính. Không đưa các em vào bài tập tâm lý nặng.',
    take: ['Clip thực hành trước / sau', 'Phim ngắn học đường', 'Chứng nhận hoàn thành và kỹ năng mềm'],
    pass: 'Hoàn thành học kỳ và phim ngắn học đường.',
    sessions: [
      S('Giai đoạn 1', 'Khám phá', ['Làm quen ống kính, phản xạ tự nhiên (nền ACT 1)', 'Trò chơi diễn xuất, làm việc nhóm']),
      S('Giai đoạn 2', 'Nền tảng hình thể', ['Giải phóng hình thể (nền ACT 4)', 'Kể chuyện bằng cơ thể']),
      S('Giai đoạn 3', 'Phim ngắn học đường', ['Tập và quay phim ngắn', 'Buổi chiếu cho phụ huynh']),
      S('Mốc 18 tuổi', 'Chuyển tiếp', ['Nhận vai teen qua dienvienvn.com', 'Hoặc chuyển thẳng lên ACT Industry Program'])
    ]
  },
  // ===== WORKSHOP =====
  { id: 'ws-casting', code: 'Workshop', name: 'Kỹ thuật casting', en: 'Casting Workshop', group: 'workshop', aud: 'adult', status: 'has',
    short: 'Casting mô phỏng và nhận xét, buổi học thử cho nhóm Casting và hồ sơ.', who: 'Người mới, người đang đi casting.', pre: 'Không', dur: '1 buổi',
    outcome: 'Biết một buổi casting diễn ra thế nào và mình cần chuẩn bị gì.', take: ['Clip casting mô phỏng', 'Nhận xét của giảng viên'], pass: '—',
    sessions: [S('Buổi 1', 'Casting mô phỏng', ['Quy trình một buổi casting', 'Diễn thử sides, nhận xét tại chỗ'])] },
  { id: 'ws-headshot', code: 'Workshop', name: 'Cảm xúc chụp headshot', en: 'Headshot Workshop', group: 'workshop', aud: 'adult', status: 'has',
    short: 'Bộ biểu cảm theo kiểu vai để chụp headshot.', who: 'Người cần ảnh hồ sơ.', pre: 'Không', dur: '1 buổi',
    outcome: 'Có bộ biểu cảm theo kiểu vai hợp với mình.', take: ['Bộ biểu cảm theo kiểu vai', 'Ảnh thử'], pass: '—',
    sessions: [S('Buổi 1', 'Biểu cảm cho headshot', ['Kiểu vai hợp với mình', 'Tập biểu cảm và chụp thử'])] },
  { id: 'ws-selftape', code: 'Workshop', name: 'Self-tape tại nhà', en: 'Self-tape Workshop', group: 'workshop', aud: 'adult', status: 'has',
    short: 'Checklist trước, trong và sau khi tự quay.', who: 'Người cần gửi self-tape cho đoàn phim.', pre: 'Không', dur: '1 buổi',
    outcome: 'Tự quay một self-tape đúng yêu cầu cơ bản.', take: ['Checklist trước / trong / sau khi quay'], pass: '—',
    sessions: [S('Buổi 1', 'Self-tape', ['Set-up điện thoại, ánh sáng, âm thanh', 'Quay thử và xem lại'])] },
];
// ===== LỚP KỸ NĂNG NGHỀ =====
const K = (id, cat, name, vi, status, short, when, dur, take, sessions) => ({ id, code: 'Nhóm ' + cat, cat, name, en: vi, group: 'skill', aud: 'adult', status, short, who: when, pre: when, dur, outcome: short, take, pass: 'Hoàn thành bài thực hành cuối lớp.', sessions });
CLASSES.push(
  K('audition', 'A', 'Audition & Self-Tape Mastery', 'Kỹ thuật thử vai và tự quay chuẩn quốc tế', 'new',
    'Set-up self-tape tại nhà, slate 15 giây, đọc nguội và lựa chọn diễn xuất khác biệt để không bị loại ngay vòng đầu.',
    'Bất kỳ lúc nào; tốt nhất sau ACT 1', '3 buổi', ['Self-tape hoàn chỉnh đạt chuẩn gửi đoàn phim', 'Checklist trước / trong / sau khi quay'],
    [S('Buổi 1', 'Set-up tại nhà', ['Góc máy, ánh sáng, âm thanh', 'Slate: giới thiệu bản thân trong 15 giây']),
     S('Buổi 2', 'Đọc nguội và lựa chọn', ['Cold reading', 'Đưa ra lựa chọn diễn xuất khác biệt']),
     S('Buổi 3', 'Quay self-tape', ['Quay một self-tape hoàn chỉnh', 'Nhận xét như người làm casting'])]),
  K('branding', 'A', 'Casting Type & Personal Branding', 'Định vị dạng vai và hồ sơ diễn viên', 'new',
    'Nhận diện thế mạnh ngoại hình, khí chất; chụp headshot đúng chuẩn; biên tập showreel; tối ưu hồ sơ dienvienvn.com.',
    'Sau ACT 0 hoặc ACT 1', '2 buổi + 1 buổi chụp', ['Bộ headshot theo dạng vai', 'Hồ sơ dienvienvn.com hoàn chỉnh', 'Kế hoạch showreel'],
    [S('Buổi 1', 'Dạng vai của bạn', ['Thế mạnh ngoại hình và khí chất', 'Dạng vai phù hợp']),
     S('Buổi 2', 'Hồ sơ và showreel', ['Bộ biểu cảm headshot', 'Biên tập showreel, tối ưu dienvienvn.com']),
     S('Buổi chụp', 'Chụp headshot', ['Chụp theo dạng vai', 'Chọn ảnh cho hồ sơ'])]),
  K('tvc', 'A', 'Commercial & TVC Acting', 'Diễn xuất quảng cáo và phim ngắn thương mại', 'new',
    'Năng lượng cao, biểu cảm bắt trọn thông điệp nhãn hàng trong 3–5 giây, ứng biến theo yêu cầu agency và client.',
    'Sau ACT 1', '3 buổi', ['2 clip quảng cáo mẫu cho showreel'],
    [S('Buổi 1', 'Năng lượng quảng cáo', ['Biểu cảm 3–5 giây', 'Diễn với sản phẩm']),
     S('Buổi 2', 'Làm việc với agency', ['Đọc brief, nhận chỉ đạo từ client', 'Ứng biến theo yêu cầu']),
     S('Buổi 3', 'Quay mẫu', ['Quay 2 clip quảng cáo', 'Nhận xét'])]),
  K('script', 'B', 'Script Analysis Lab', 'Giải mã kịch bản và ẩn ý', 'new',
    'Bóc tách subtext, chia nhịp phân cảnh (beats), xác định mục tiêu nhân vật và rào cản tâm lý trước khi bấm máy.',
    'Sau ACT 1, trước ACT 3', '3 buổi', ['Bản phân tích mẫu cho 2 cảnh', 'Bộ câu hỏi tự phân tích kịch bản'],
    [S('Buổi 1', 'Subtext', ['Ẩn ý sau lời thoại', 'Bài đọc cảnh']),
     S('Buổi 2', 'Beats', ['Chia nhịp phân cảnh', 'Thay đổi trong mỗi nhịp']),
     S('Buổi 3', 'Mục tiêu và rào cản', ['Objective của nhân vật', 'Áp dụng vào 2 cảnh'])]),
  K('mechanics', 'B', 'On-Camera Mechanics', 'Kỷ luật ống kính và mặt sàn', 'new',
    'Đi đúng dấu sàn không nhìn xuống, giữ trục mắt, cheating for camera, điều tiết biểu cảm theo cỡ cảnh toàn, trung, cận.',
    'Cùng hoặc sau ACT 4, trước ACT Onset', '2 buổi', ['Clip một cảnh ở 3 cỡ cảnh'],
    [S('Buổi 1', 'Marks và eyeline', ['Đi đúng dấu sàn không nhìn xuống', 'Giữ trục mắt với bạn diễn và ống kính']),
     S('Buổi 2', 'Cỡ cảnh', ['Cheating for camera', 'Biên độ biểu cảm theo cảnh toàn, trung, cận'])]),
  K('voice', 'B', 'Voice & Whisper Acting', 'Đài từ điện ảnh và thoại vi mô', 'new',
    'Hơi thở bằng cơ bụng, đài từ tự nhiên không giọng kịch, thoại thì thầm hợp với micro cài áo.',
    'Sau ACT 1', '3 buổi', ['Bài luyện hơi và giọng hằng ngày', 'Bản thu trước / sau'],
    [S('Buổi 1', 'Hơi thở', ['Thở bằng cơ bụng', 'Bài luyện hằng ngày']),
     S('Buổi 2', 'Đài từ tự nhiên', ['Bỏ giọng kịch sân khấu', 'Chỉnh giọng vùng miền khi cần']),
     S('Buổi 3', 'Whisper acting', ['Thoại thì thầm với micro cài áo', 'Thu và nghe lại'])]),
  K('crew', 'C', 'On-Set Survival & Crew Hierarchy', 'Luật ngầm phim trường và cấu trúc tổ sản xuất', 'new',
    'Chức năng từng bộ phận trên set để biết hỏi ai, báo cáo cho ai; quy trình một ngày quay từ call sheet đến Action / Cut.',
    'Trước ACT Onset hoặc ngày quay đầu tiên', '2 buổi', ['Sơ đồ tổ sản xuất', 'Mẫu call sheet và checklist ngày quay'],
    [S('Buổi 1', 'Ai làm gì trên set', ['Đạo diễn, DOP, AD, thư ký trường quay, âm thanh, phục trang, hóa trang', 'Hỏi ai, báo cáo cho ai']),
     S('Buổi 2', 'Một ngày quay chuẩn', ['Call sheet, blocking, rehearsal, lighting', 'Đến khi hô Action / Cut'])]),
  K('continuity', 'C', 'Working with Camera, Sound & Continuity', 'Làm việc với tổ quay, âm thanh và raccord', 'new',
    'Giữ continuity về động tác, đạo cụ, hướng nhìn giữa các take; tương tác với micro cài áo; kỷ luật mặt sàn cho DOP.',
    'Từ ACT 4, trước ACT Onset', '2 buổi', ['Bài tập continuity nhiều take có nhận xét'],
    [S('Buổi 1', 'Continuity', ['Động tác, đạo cụ, hướng nhìn giữa các take', 'Bài tập nhiều take']),
     S('Buổi 2', 'Âm thanh và ánh sáng', ['Micro cài áo: tránh cọ xát, che micro', 'Kỷ luật mặt sàn cho DOP'])]),
  K('direction', 'C', 'Taking Direction & Set Adaptability', 'Tiếp nhận chỉ đạo và xử lý tình huống trên set', 'new',
    'Đổi lời chỉ đạo thành hành động ngay, không tranh luận; giữ bình tĩnh và thể lực khi lịch quay đổi đột xuất.',
    'Sau ACT 2', '2 buổi', ['Clip một cảnh diễn theo 3 chỉ đạo khác nhau'],
    [S('Buổi 1', 'Giải mã chỉ đạo', ['Hiểu ngôn từ của đạo diễn', 'Diễn lại theo chỉ đạo mới']),
     S('Buổi 2', 'Thích nghi trên set', ['Sửa thoại phút chót, đổi bối cảnh', 'Phân bổ thể lực khi quay đêm'])]),
  K('combat', 'D', 'Stage Combat & Action Basics', 'Hành động và đánh đấm an toàn trước ống kính', 'new',
    'Phối hợp đòn đánh, ngã, phản ứng va chạm chân thực ở từng góc máy mà vẫn an toàn tuyệt đối.',
    'Cùng hoặc sau ACT 4', '4 buổi', ['Clip một cảnh hành động có biên đạo', 'Huy hiệu kỹ năng hành động'],
    [S('Buổi 1', 'Nguyên tắc an toàn', ['Khoảng cách, tín hiệu, đồng thuận', 'Khởi động']),
     S('Buổi 2', 'Đòn đánh và phản ứng', ['Đòn đánh theo góc máy', 'Phản ứng chân thực']),
     S('Buổi 3', 'Ngã và va chạm', ['Kỹ thuật ngã an toàn', 'Va chạm có kiểm soát']),
     S('Buổi 4', 'Quay cảnh hành động', ['Biên đạo một cảnh ngắn', 'Quay và nhận xét'])]),
  K('mocap', 'D', 'Motion Capture & Green Screen Acting', 'Diễn xuất với công nghệ mới', 'new',
    'Tưởng tượng không gian, tương tác với phông xanh, nhân vật CGI hoặc môi trường LED ảo.',
    'Sau ACT 3', '2 buổi', ['Clip diễn trước phông xanh đã ghép nền'],
    [S('Buổi 1', 'Phông xanh', ['Tưởng tượng không gian', 'Phản ứng với thứ không có thật']),
     S('Buổi 2', 'CGI và LED', ['Diễn với nhân vật CGI', 'Quay clip ghép nền'])]),
  K('safeset', 'E', 'Safe Set & De-roling', 'Xả vai và ranh giới an toàn nghề nghiệp', 'new',
    'Quy trình 3 bước xả vai sau cảnh tâm lý nặng; quy chuẩn an toàn (5C) trong cảnh nhạy cảm, hành động; nguyên tắc đồng thuận.',
    'Cùng ACT 2; bắt buộc trước ACT Onset', '2 buổi', ['Quy trình xả vai cá nhân', 'Mẫu thỏa thuận ranh giới cho cảnh nhạy cảm'],
    [S('Buổi 1', 'Xả vai', ['Quy trình 3 bước sau cảnh nặng', 'Nhận biết kiệt sức cảm xúc']),
     S('Buổi 2', 'Ranh giới an toàn', ['Quy chuẩn 5C, nguyên tắc đồng thuận', 'Phân biệt rào cản tâm lý và ranh giới cá nhân'])]),
  K('business', 'E', 'Actor as a Business', 'Quản trị sự nghiệp và hợp đồng diễn viên', 'new',
    'Đọc hiểu hợp đồng (cát-xê, bản quyền hình ảnh, NDA), quản lý tài chính nghề tự do, giao tiếp với báo chí.',
    'Sau ACT 4 hoặc khi bắt đầu nhận job', '1–2 buổi', ['Checklist đọc hợp đồng', 'Mẫu bảng giá cát-xê', 'Kế hoạch tài chính cá nhân'],
    [S('Buổi 1', 'Hợp đồng', ['Cát-xê, bản quyền hình ảnh, NDA', 'Checklist trước khi ký']),
     S('Buổi 2', 'Tài chính và truyền thông', ['Quản lý thu nhập nghề tự do', 'Trả lời báo chí khi ra mắt phim'])])
);
const CATS = { A: 'Casting và hồ sơ', B: 'Kỹ thuật trường quay', C: 'Kỷ luật phim trường', D: 'Kỹ năng đặc thù', E: 'An toàn và sự nghiệp' };
// ===== ĐÀO TẠO Ê-KÍP SẢN XUẤT =====
const CREWCATS = { X1: 'Làm việc với diễn viên', X2: 'Vận hành phim trường', X3: 'Kỹ thuật hình ảnh và âm thanh' };
const P = (k, ...v) => ({ k, v });
const C = (id, cat, name, en, o) => Object.assign({ id, code: name, crewCat: cat, name, en, group: 'crew', aud: 'adult', status: 'new' }, o);
CLASSES.push(
  C('directing-actors', 'X1', 'Đạo diễn làm việc với diễn viên', 'Directing Actors', {
    short: 'Chỉ đạo diễn xuất bằng ngôn ngữ của diễn viên: đọc kịch bản cùng diễn viên, đưa chỉ đạo ngắn và trúng, lấy được take tốt nhất.',
    who: 'Đạo diễn trẻ làm phim ngắn, quảng cáo, MV; sinh viên điện ảnh.', pre: 'Đã đạo diễn ít nhất một sản phẩm ngắn', dur: '6 buổi + thực hành trên ACT Onset',
    outcome: 'Dẫn dắt diễn viên từ buổi đọc kịch bản đến ngày quay, đưa chỉ đạo mà diễn viên làm được ngay.',
    learn: ['Phân tích cảnh và nhân vật bằng 10 công cụ A.C.T, cùng ngôn ngữ với diễn viên.', 'Đưa chỉ đạo bằng mục tiêu, chủ ý và hành động thay vì mô tả kết quả.', 'Tổ chức buổi đọc kịch bản và buổi tập trước ngày quay.', 'Giữ an toàn và ranh giới cho diễn viên trong cảnh nhạy cảm.'],
    take: ['Một cảnh ngắn do học viên đạo diễn với diễn viên A.C.T', 'Bộ ghi chú chỉ đạo cho cảnh đó'],
    pass: 'Đạo diễn trọn một cảnh trên dự án ACT Onset hoặc bài tập cuối khóa.',
    sessions: [
      { t: 'Buổi 1', title: 'Diễn viên cần gì từ đạo diễn', parts: [P('Bài giảng', 'Phương pháp A.C.T: suy nghĩ có chủ ý, lắng nghe và phản ứng.', 'Vì sao chỉ đạo bằng kết quả ("buồn hơn đi") ít hiệu quả.'), P('Thực hành', 'Quan sát một buổi tập ACT 1, ghi lại cách diễn viên làm việc.')] },
      { t: 'Buổi 2', title: 'Phân tích cảnh cho đạo diễn', parts: [P('Bài giảng', '10 công cụ phân tích cảnh phim từ góc nhìn đạo diễn: thắng hay thua, mục tiêu, trở ngại, khoảnh khắc trước cảnh.', 'Tìm nhịp (beats) và bước ngoặt cảm xúc của cảnh.'), P('Bài tập', 'Phân tích một cảnh 2 người, chuẩn bị chỉ đạo cho từng nhịp.')] },
      { t: 'Buổi 3', title: 'Ngôn ngữ chỉ đạo', parts: [P('Bài giảng', 'Chỉ đạo bằng động từ hành động, chủ ý, hình ảnh; một chỉ đạo mỗi lần.', 'Cách đổi hướng khi take chưa đúng mà không làm diễn viên mất tự tin.'), P('Thực hành', 'Làm việc với diễn viên A.C.T: thử 3 chỉ đạo khác nhau cho cùng một cảnh.')] },
      { t: 'Buổi 4', title: 'Đọc kịch bản và tập', parts: [P('Bài giảng', 'Tổ chức buổi table read, buổi tập trước ngày quay; khi nào nên tập, khi nào nên giữ sự tươi mới.'), P('Thực hành', 'Dẫn một buổi đọc kịch bản với 2–3 diễn viên.')] },
      { t: 'Buổi 5', title: 'Diễn viên trước máy quay', parts: [P('Bài giảng', 'Cỡ cảnh và biên độ diễn; giữ cảm xúc qua nhiều take; continuity của diễn xuất.', 'An toàn và ranh giới trong cảnh thân mật, cảnh hành động.'), P('Thực hành', 'Quay một cảnh ngắn với nhiều cỡ cảnh.')] },
      { t: 'Buổi 6', title: 'Xem lại và nhận xét', parts: [P('Thực hành', 'Xem lại cảnh đã quay, nhận xét chéo giữa đạo diễn và diễn viên.'), P('Chuẩn bị', 'Nhận vai trò trong dự án ACT Onset.')] },
      { t: 'Thực chiến', title: 'Dự án ACT Onset', parts: [P('Nội dung', 'Đạo diễn hoặc đồng đạo diễn một cảnh trong phim ngắn của khóa, làm việc với học viên ACT Onset.')] }
    ] }),
  C('casting-director', 'X1', 'Casting Director', 'Tổ chức casting và tuyển chọn diễn viên', {
    short: 'Từ breakdown vai đến buổi callback: tổ chức casting, đọc self-tape, chọn diễn viên và làm việc với đạo diễn.',
    who: 'Người muốn làm casting, trợ lý casting, nhà sản xuất nhỏ tự casting cho dự án.', pre: 'Không bắt buộc', dur: '5 buổi + casting thật cho ACT Onset',
    outcome: 'Tự tổ chức một vòng casting hoàn chỉnh và đề xuất được diễn viên phù hợp cho đạo diễn.',
    learn: ['Viết breakdown vai và casting call rõ ràng.', 'Đọc hồ sơ, self-tape; nhận ra diễn viên có thể nhận chỉ đạo.', 'Điều phối buổi casting trực tiếp, đọc thoại cùng diễn viên (reader).', 'Dùng dienvienvn.com để tìm và lọc diễn viên.'],
    take: ['Bộ mẫu breakdown, casting call, lịch casting', 'Danh sách đề xuất diễn viên cho một vai thật'],
    pass: 'Tổ chức vòng casting cho một vai trong dự án ACT Onset.',
    sessions: [
      { t: 'Buổi 1', title: 'Casting trong quy trình sản xuất', parts: [P('Bài giảng', 'Vai trò casting director, làm việc với đạo diễn và nhà sản xuất.', 'Quy trình: breakdown → casting call → sàng lọc → casting → callback → chốt vai.')] },
      { t: 'Buổi 2', title: 'Breakdown và casting call', parts: [P('Bài giảng', 'Đọc kịch bản để tách vai; mô tả nhân vật, dạng vai, yêu cầu.'), P('Thực hành', 'Viết breakdown và casting call cho một kịch bản ngắn; đăng thử trên dienvienvn.com.')] },
      { t: 'Buổi 3', title: 'Sàng lọc hồ sơ và self-tape', parts: [P('Bài giảng', 'Đọc headshot, showreel, self-tape; tiêu chí chọn vào vòng trong.'), P('Thực hành', 'Chấm một bộ self-tape thật của học viên A.C.T.')] },
      { t: 'Buổi 4', title: 'Điều phối buổi casting', parts: [P('Bài giảng', 'Chuẩn bị phòng casting, sides, lịch; làm reader; đưa điều chỉnh để thử khả năng nhận chỉ đạo.'), P('Thực hành', 'Tổ chức buổi casting mô phỏng với diễn viên A.C.T.')] },
      { t: 'Buổi 5', title: 'Callback và chốt vai', parts: [P('Bài giảng', 'Chemistry read, trình bày lựa chọn với đạo diễn, thông báo kết quả chuyên nghiệp.')] },
      { t: 'Thực chiến', title: 'Casting cho ACT Onset', parts: [P('Nội dung', 'Tổ chức vòng casting cho phim ngắn của khóa ACT Onset.')] }
    ] }),
  C('assistant-director', 'X2', 'Trợ lý đạo diễn', 'Assistant Director (AD)', {
    short: 'Người giữ nhịp phim trường: bóc tách kịch bản, lập lịch quay, viết call sheet và điều phối hiện trường.',
    who: 'Người muốn vào nghề sản xuất phim, quảng cáo; PA muốn lên AD.', pre: 'Không bắt buộc', dur: '6 buổi + làm AD trên ACT Onset',
    outcome: 'Lập được lịch quay, call sheet và điều phối một ngày quay đúng giờ.',
    learn: ['Bóc tách kịch bản (script breakdown) theo cảnh, nhân vật, đạo cụ, bối cảnh.', 'Lập lịch quay (shooting schedule) tối ưu theo bối cảnh và diễn viên.', 'Viết call sheet và điều phối hiện trường.', 'Giao tiếp với các tổ và với diễn viên trên set.'],
    take: ['Bộ breakdown, lịch quay, call sheet mẫu', 'Kinh nghiệm làm AD một ngày quay thật'],
    pass: 'Làm AD cho ít nhất một ngày quay của ACT Onset.',
    sessions: [
      { t: 'Buổi 1', title: 'Cấu trúc tổ sản xuất', parts: [P('Bài giảng', 'Vai trò 1st AD, 2nd AD, PA; ai báo cáo cho ai trên set.')] },
      { t: 'Buổi 2', title: 'Bóc tách kịch bản', parts: [P('Thực hành', 'Breakdown một kịch bản ngắn: cảnh, nhân vật, đạo cụ, phục trang, bối cảnh, ngày/đêm.')] },
      { t: 'Buổi 3', title: 'Lập lịch quay', parts: [P('Bài giảng', 'Gom cảnh theo bối cảnh, diễn viên, ánh sáng; ước lượng thời gian mỗi cảnh.'), P('Thực hành', 'Lập lịch quay 2 ngày cho kịch bản đã bóc tách.')] },
      { t: 'Buổi 4', title: 'Call sheet', parts: [P('Thực hành', 'Viết call sheet đầy đủ: giờ tập trung, cảnh quay, diễn viên, liên lạc, an toàn.')] },
      { t: 'Buổi 5', title: 'Điều phối hiện trường', parts: [P('Bài giảng', 'Quy trình một take: rehearsal, lighting, "quay", "cắt"; giữ nhịp và xử lý trễ lịch.', 'Làm việc với diễn viên: gọi diễn viên, chuẩn bị, chờ cảnh.')] },
      { t: 'Buổi 6', title: 'Ngày quay mô phỏng', parts: [P('Thực hành', 'Điều phối một buổi quay mô phỏng cùng học viên diễn viên và ê-kíp.')] },
      { t: 'Thực chiến', title: 'AD cho ACT Onset', parts: [P('Nội dung', 'Làm trợ lý đạo diễn cho ngày quay phim ngắn của khóa.')] }
    ] }),
  C('script-supervisor', 'X2', 'Thư ký trường quay', 'Script Supervisor', {
    short: 'Người giữ continuity cho cả bộ phim: theo dõi kịch bản, ghi chép từng take, báo cho tổ dựng.',
    who: 'Người cẩn thận, thích chi tiết, muốn vào nghề sản xuất.', pre: 'Không bắt buộc', dur: '4 buổi + làm thư ký trên ACT Onset',
    outcome: 'Ghi chép continuity và báo cáo take đầy đủ cho một ngày quay.',
    learn: ['Đánh dấu kịch bản (lined script) và theo dõi thoại.', 'Theo dõi continuity: động tác, đạo cụ, phục trang, hướng nhìn.', 'Ghi báo cáo take cho tổ dựng.'],
    take: ['Mẫu lined script và báo cáo continuity', 'Báo cáo của một ngày quay thật'],
    pass: 'Hoàn thành báo cáo continuity cho một ngày quay ACT Onset.',
    sessions: [
      { t: 'Buổi 1', title: 'Vai trò thư ký trường quay', parts: [P('Bài giảng', 'Continuity là gì, vì sao ảnh hưởng tới khâu dựng; làm việc với đạo diễn và DOP.')] },
      { t: 'Buổi 2', title: 'Lined script và theo dõi thoại', parts: [P('Thực hành', 'Đánh dấu kịch bản theo từng cỡ cảnh; ghi lệch thoại so với kịch bản.')] },
      { t: 'Buổi 3', title: 'Continuity hình ảnh', parts: [P('Thực hành', 'Theo dõi động tác, đạo cụ, phục trang, hướng nhìn qua nhiều take; chụp ảnh tham chiếu.')] },
      { t: 'Buổi 4', title: 'Báo cáo cho tổ dựng', parts: [P('Thực hành', 'Viết báo cáo take: take tốt, lỗi, ghi chú của đạo diễn.')] },
      { t: 'Thực chiến', title: 'Thư ký cho ACT Onset', parts: [P('Nội dung', 'Làm thư ký trường quay cho phim ngắn của khóa.')] }
    ] }),
  C('production-manager', 'X2', 'Quản lý sản xuất', 'Production Manager / Line Producer', {
    short: 'Biến kịch bản thành kế hoạch làm được: ngân sách, hậu cần, hợp đồng, điều phối ê-kíp.',
    who: 'Người muốn làm sản xuất, điều phối dự án phim, quảng cáo, MV.', pre: 'Không bắt buộc', dur: '6 buổi + quản lý sản xuất ACT Onset',
    outcome: 'Lập ngân sách và kế hoạch sản xuất cho một phim ngắn, điều phối ê-kíp đến ngày quay.',
    learn: ['Lập ngân sách sản xuất từ bản bóc tách kịch bản.', 'Tìm bối cảnh, xin phép quay, thuê thiết bị.', 'Hợp đồng và cát-xê cơ bản cho diễn viên, ê-kíp.', 'Làm việc với nhà tài trợ.'],
    take: ['Mẫu ngân sách, kế hoạch sản xuất, hợp đồng', 'Kinh nghiệm quản lý sản xuất một phim ngắn'],
    pass: 'Lập ngân sách và kế hoạch cho dự án ACT Onset của khóa.',
    sessions: [
      { t: 'Buổi 1', title: 'Quy trình sản xuất phim', parts: [P('Bài giảng', 'Tiền kỳ, sản xuất, hậu kỳ; vai trò quản lý sản xuất và line producer.')] },
      { t: 'Buổi 2', title: 'Ngân sách', parts: [P('Thực hành', 'Lập ngân sách phim ngắn từ bản bóc tách: nhân sự, thiết bị, bối cảnh, hậu kỳ, dự phòng.')] },
      { t: 'Buổi 3', title: 'Bối cảnh và thiết bị', parts: [P('Bài giảng', 'Tìm và khảo sát bối cảnh, xin phép quay; thuê thiết bị, xe, ăn uống.')] },
      { t: 'Buổi 4', title: 'Nhân sự và hợp đồng', parts: [P('Bài giảng', 'Tuyển ê-kíp; hợp đồng, cát-xê, bản quyền hình ảnh, bảo mật.')] },
      { t: 'Buổi 5', title: 'Tài trợ', parts: [P('Bài giảng', 'Đóng gói dự án gọi tài trợ; quyền lợi nhà tài trợ trong phim và sự kiện công chiếu.')] },
      { t: 'Buổi 6', title: 'Kế hoạch tổng', parts: [P('Thực hành', 'Trình bày kế hoạch sản xuất hoàn chỉnh cho một phim ngắn.')] },
      { t: 'Thực chiến', title: 'Sản xuất ACT Onset', parts: [P('Nội dung', 'Tham gia quản lý sản xuất phim ngắn của khóa, từ tiền kỳ đến công chiếu.')] }
    ] }),
  C('camera', 'X3', 'Quay phim', 'Camera & Cinematography', {
    short: 'Máy quay, ống kính, bố cục và chuyển động máy để kể chuyện bằng hình ảnh.',
    who: 'Người mới vào nghề quay phim, người làm nội dung muốn nâng chất lượng hình ảnh.', pre: 'Không bắt buộc', dur: '6 buổi (hợp tác đối tác thiết bị)',
    outcome: 'Vận hành máy quay và thiết kế cỡ cảnh, góc máy cho một cảnh phim.',
    learn: ['Vận hành máy quay: khẩu, tốc độ, ISO, cân bằng trắng, lấy nét.', 'Ống kính, cỡ cảnh, góc máy, bố cục.', 'Chuyển động máy: tripod, gimbal, cầm tay.', 'Làm việc với đạo diễn và diễn viên trên set.'],
    take: ['Một cảnh ngắn do học viên quay', 'Shot list cho cảnh đó'],
    pass: 'Quay hoàn chỉnh một cảnh theo shot list.',
    sessions: [
      { t: 'Buổi 1', title: 'Máy quay cơ bản', parts: [P('Thực hành', 'Khẩu, tốc độ, ISO, cân bằng trắng, lấy nét.')] },
      { t: 'Buổi 2', title: 'Ống kính và cỡ cảnh', parts: [P('Bài giảng', 'Tiêu cự, độ sâu trường ảnh; cỡ cảnh toàn, trung, cận.')] },
      { t: 'Buổi 3', title: 'Bố cục và góc máy', parts: [P('Thực hành', 'Quy tắc 180 độ, eyeline, bố cục theo cảm xúc cảnh.')] },
      { t: 'Buổi 4', title: 'Chuyển động máy', parts: [P('Thực hành', 'Tripod, gimbal, cầm tay; khi nào nên đứng yên, khi nào nên di chuyển.')] },
      { t: 'Buổi 5', title: 'Shot list', parts: [P('Thực hành', 'Lập shot list từ kịch bản cùng đạo diễn.')] },
      { t: 'Buổi 6', title: 'Quay cảnh', parts: [P('Thực hành', 'Quay một cảnh với diễn viên A.C.T theo shot list.')] }
    ] }),
  C('lighting', 'X3', 'Ánh sáng', 'Lighting', {
    short: 'Ánh sáng ba điểm, ánh sáng theo cảm xúc cảnh, làm việc an toàn với thiết bị điện.',
    who: 'Người mới vào tổ ánh sáng, người làm nội dung tự quay.', pre: 'Không bắt buộc', dur: '4 buổi (hợp tác đối tác thiết bị)',
    outcome: 'Dựng ánh sáng cho một cảnh trong nhà theo đúng cảm xúc đạo diễn muốn.',
    learn: ['Ánh sáng ba điểm: key, fill, back.', 'Ánh sáng theo cảm xúc: tông sáng, tông tối, nhiệt độ màu.', 'An toàn điện và thiết bị trên set.'],
    take: ['Sơ đồ ánh sáng cho một cảnh', 'Clip cảnh đã dựng sáng'],
    pass: 'Dựng sáng hoàn chỉnh một cảnh trong nhà.',
    sessions: [
      { t: 'Buổi 1', title: 'Ánh sáng ba điểm', parts: [P('Thực hành', 'Key, fill, back light trên diễn viên.')] },
      { t: 'Buổi 2', title: 'Ánh sáng và cảm xúc', parts: [P('Bài giảng', 'Tông sáng, tông tối, tương phản, nhiệt độ màu.')] },
      { t: 'Buổi 3', title: 'Ánh sáng tự nhiên và bối cảnh', parts: [P('Thực hành', 'Tận dụng ánh sáng cửa sổ, kết hợp đèn; an toàn điện.')] },
      { t: 'Buổi 4', title: 'Dựng sáng một cảnh', parts: [P('Thực hành', 'Vẽ sơ đồ và dựng sáng một cảnh cùng tổ quay.')] }
    ] }),
  C('location-sound', 'X3', 'Thu âm hiện trường', 'Location Sound', {
    short: 'Micro cài áo, micro boom, thu thoại sạch và làm việc với diễn viên trên set.',
    who: 'Người mới vào tổ âm thanh, người làm nội dung.', pre: 'Không bắt buộc', dur: '4 buổi (hợp tác đối tác thiết bị)',
    outcome: 'Thu được thoại sạch cho một cảnh quay ngoài hiện trường.',
    learn: ['Chọn và gắn micro cài áo, cầm boom.', 'Kiểm soát tiếng ồn hiện trường, room tone.', 'Đồng bộ âm thanh và hình ảnh, ghi chú cho tổ dựng.'],
    take: ['File thoại của một cảnh quay', 'Báo cáo âm thanh'],
    pass: 'Thu âm hoàn chỉnh một cảnh quay.',
    sessions: [
      { t: 'Buổi 1', title: 'Micro và máy thu', parts: [P('Thực hành', 'Micro cài áo, micro boom, máy thu; mức thu.')] },
      { t: 'Buổi 2', title: 'Làm việc với diễn viên', parts: [P('Thực hành', 'Gắn micro cài áo tránh cọ xát; phối hợp khi diễn viên di chuyển.')] },
      { t: 'Buổi 3', title: 'Hiện trường', parts: [P('Thực hành', 'Kiểm soát tiếng ồn, thu room tone, ghi báo cáo âm thanh.')] },
      { t: 'Buổi 4', title: 'Thu một cảnh', parts: [P('Thực hành', 'Thu âm một cảnh quay cùng tổ quay và diễn viên.')] }
    ] }),
  C('makeup-wardrobe', 'X3', 'Hóa trang và phục trang', 'Makeup & Wardrobe for Film', {
    short: 'Hóa trang trước máy quay và xây dựng tạo hình nhân vật qua trang phục.',
    who: 'Người làm makeup, stylist muốn chuyển sang phim.', pre: 'Có kỹ năng makeup hoặc stylist cơ bản', dur: '6 buổi',
    outcome: 'Thiết kế tạo hình cho một nhân vật và giữ continuity tạo hình qua các ngày quay.',
    learn: ['Hóa trang cho máy quay: da, ánh sáng, cận cảnh.', 'Tạo hình nhân vật từ kịch bản: tuổi, tầng lớp, tính cách.', 'Hóa trang hiệu ứng cơ bản: vết thương, già hóa.', 'Continuity tạo hình qua nhiều ngày quay.'],
    take: ['Bảng tạo hình (look book) cho một nhân vật', 'Ảnh continuity'],
    pass: 'Hoàn thành tạo hình cho một nhân vật trong bài tập cuối khóa.',
    sessions: [
      { t: 'Buổi 1', title: 'Hóa trang cho máy quay', parts: [P('Thực hành', 'Khác biệt giữa makeup sự kiện và makeup phim; da dưới ánh sáng và cận cảnh.')] },
      { t: 'Buổi 2', title: 'Tạo hình từ kịch bản', parts: [P('Bài giảng', 'Đọc kịch bản để xây tạo hình: tuổi, tầng lớp, tính cách, hành trình nhân vật.')] },
      { t: 'Buổi 3', title: 'Phục trang', parts: [P('Thực hành', 'Chọn và phối trang phục theo nhân vật; bảng màu với đạo diễn và DOP.')] },
      { t: 'Buổi 4', title: 'Hiệu ứng cơ bản', parts: [P('Thực hành', 'Vết thương, mồ hôi, già hóa đơn giản.')] },
      { t: 'Buổi 5', title: 'Continuity tạo hình', parts: [P('Thực hành', 'Chụp ảnh tham chiếu, ghi chép tạo hình theo cảnh.')] },
      { t: 'Buổi 6', title: 'Look book', parts: [P('Thực hành', 'Trình bày look book cho một nhân vật với đạo diễn.')] }
    ] }),
  C('editing', 'X3', 'Dựng phim cơ bản', 'Editing', {
    short: 'Dựng phim kể chuyện: nhịp cắt, chọn take diễn xuất tốt, âm thanh và màu cơ bản.',
    who: 'Người mới học dựng, người làm nội dung, diễn viên muốn tự dựng showreel.', pre: 'Có máy tính cài phần mềm dựng', dur: '6 buổi',
    outcome: 'Dựng hoàn chỉnh một cảnh và một showreel ngắn.',
    learn: ['Quản lý dữ liệu và quy trình dựng.', 'Chọn take theo diễn xuất, nhịp cắt theo cảm xúc cảnh.', 'Âm thanh và màu cơ bản.', 'Dựng showreel cho diễn viên.'],
    take: ['Một cảnh đã dựng', 'Một showreel 60–90 giây'],
    pass: 'Nộp cảnh dựng và showreel hoàn chỉnh.',
    sessions: [
      { t: 'Buổi 1', title: 'Quy trình dựng', parts: [P('Thực hành', 'Quản lý dữ liệu, đọc báo cáo của thư ký trường quay.')] },
      { t: 'Buổi 2', title: 'Chọn take diễn xuất', parts: [P('Bài giảng', 'Nhận ra take có sự thật; dựng theo phản ứng của nhân vật.')] },
      { t: 'Buổi 3', title: 'Nhịp cắt', parts: [P('Thực hành', 'Dựng cảnh đối thoại, cảnh hành động, montage không thoại.')] },
      { t: 'Buổi 4', title: 'Âm thanh', parts: [P('Thực hành', 'Làm sạch thoại, nhạc nền, hiệu ứng.')] },
      { t: 'Buổi 5', title: 'Màu cơ bản', parts: [P('Thực hành', 'Cân màu, tạo tông theo cảm xúc phim.')] },
      { t: 'Buổi 6', title: 'Showreel', parts: [P('Thực hành', 'Dựng showreel 60–90 giây cho một diễn viên A.C.T.')] }
    ] })
);
