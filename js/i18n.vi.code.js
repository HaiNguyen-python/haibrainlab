// Interactive Brain Lab — Vietnamese: the Programming brain tab (tab 7). Loaded after i18n.vi.js and before app.js.
// Headings, buttons, options and labels go through the exact-match `text` dictionary; paragraphs and the
// evidence cards are replaced by element id (`html`); the task descriptions and region labels are merged
// into the app's data (`data`). Study names and the reading list stay as published.
(function(){ const V=window.I18N.vi; V.ui=V.ui||{}; V.text=V.text||{}; V.html=V.html||{}; V.chart=V.chart||{}; V.data=V.data||{};

Object.assign(V.ui, {
  codeAxis:'trước ←   bán cầu trái, nhìn từ bên (nét đứt = ở sâu hoặc phía bên kia)   → sau',
  ctIntr:'Tải nội tại', ctExtr:'Tải ngoại lai', ctGerm:'Tải hữu ích (cho việc học)', ctEvidence:'Bằng chứng: ',
  ceImm:'Kết quả ngay lúc đó', ceEnc:'Đã ghi vào trí nhớ (lược đồ)', ceRecall:'Nhớ lại sau 1 tuần', ceConf:'Tự tin', ceFrus:'Bực bội',
  ceMin:'phút mỗi bài', ceGap:'chênh lệch tự tin − nhớ lại', cePts:'điểm',
});

Object.assign(V.text, {
  '1 · Watch it in 3D':'1 · Xem trong 3D',
  'Reading code (novice)':'Đọc mã (người mới)', 'Hunting a bug':'Săn một lỗi', 'Writing code from a task':'Viết mã từ đề bài', 'The expert brain':'Bộ não chuyên gia',
  'Easy answers: AI solution vs working it out':'Câu trả lời dễ: lời giải từ AI so với tự làm',
  '2 · Which networks, for which task, at which level of expertise':'2 · Mạng nào, cho nhiệm vụ nào, ở trình độ nào',
  'Reading and tracing code':'Đọc và lần vết mã', 'Finding a bug':'Tìm một lỗi', 'Writing code from a problem statement':'Viết mã từ đề bài',
  'Manipulating a data structure (tree, list)':'Thao tác với cấu trúc dữ liệu (cây, danh sách)',
  'Reading a complete solution (from an AI or the answer key)':'Đọc một lời giải hoàn chỉnh (từ AI hoặc đáp án)',
  'Novice (first course)':'Người mới (khóa đầu tiên)', 'Expert (~1000+ hours)':'Chuyên gia (~1000+ giờ)',
  '3 · The cost of easy answers: a model to think with':'3 · Cái giá của câu trả lời dễ: một mô hình để suy nghĩ',
  'Exercise difficulty for this student':'Độ khó của bài tập với học sinh này', 'Prior knowledge':'Kiến thức đã có', 'Exercises in the session':'Số bài tập trong buổi học',
  'Reading list':'Tài liệu nên đọc', 'Caveats':'Lưu ý',
});

Object.assign(V.chart, {
  'Predicted recall of the pattern (%) over the following weeks':'Dự đoán khả năng nhớ lại mẫu (%) trong các tuần sau',
  'days after the session':'số ngày sau buổi học',
});

Object.assign(V.html, {
  codeIntro:`<h2>Bộ não hoạt động thế nào khi học sinh học lập trình</h2>
      <p class="lead">Góc nhìn nghiên cứu dành cho việc dạy lập trình. Mọi nội dung ở đây dựa trên các nghiên cứu đã công bố về chụp ảnh não và khoa học nhận thức ở người lập trình (liệt kê ở mục 4), được chuyển sang cùng mô hình não dùng trong các thẻ khác. Chỗ nào ứng dụng đi xa hơn bằng chứng, chúng tôi đều nói rõ.</p>
      <div class="keyfacts">
        <div><b>Não không đọc mã bằng một "vùng toán".</b><span>Khi hiểu mã, não dùng mạng điều hành đa dụng: vỏ não trước trán lưng bên và vỏ não đỉnh, cùng vùng trán dưới và thái dương giữa bên trái để xử lý tên gọi và cấu trúc.</span></div>
        <div><b>Giỏi hơn nghĩa là não hoạt động ít hơn, không phải nhiều hơn.</b><span>Chuyên gia có mức kích hoạt thấp và hiệu quả hơn, đọc theo từng khối; cách não họ biểu diễn mã trở nên giống ngôn ngữ hơn.</span></div>
        <div><b>Lỗi được cảm thấy trước, rồi mới được tìm ra.</b><span>Phát hiện lỗi huy động vỏ đai trước và thùy đảo, hệ thống báo "có gì đó sai", trước khi phân tích.</span></div>
        <div><b>Học là tự tạo ra.</b><span>Trí nhớ được ghi lại tương ứng với lượng nhớ lại và tự xây dựng mà học sinh thực hiện; một đáp án đến trước khi thử sẽ bỏ qua đúng bước ghi ký ức.</span></div>
      </div>`,
  code3dLead:'Năm kịch bản trên bộ não hoạt động, dựng từ các nghiên cứu bên dưới. Mỗi bước nêu tên các vùng não, tín hiệu và điều học sinh trải qua.',
  codeNetNote:'Mức kích hoạt là phần tổng hợp định tính từ các nghiên cứu ở mục 4, không phải số đo. Các thanh tải theo thuyết tải nhận thức: tải nội tại (bản thân nhiệm vụ), tải ngoại lai (cách trình bày và sự xao nhãng), tải hữu ích (xây dựng lược đồ kiến thức).',
  codeEasyLead:'Bốn cách một học sinh có thể gặp cùng một bài tập. Mô hình kết hợp hiệu ứng tự tạo ra, hiệu ứng kiểm tra, khó khăn có ích và thất bại hữu ích thành một ước lượng: bao nhiêu được ghi vào trí nhớ, nó phai đi thế nào, và học sinh tự tin đến đâu. Đây là một bộ giả thuyết cần kiểm chứng, không phải dữ liệu.',
  codeEasyRead:'<b>Cách đọc mô hình.</b> Đưa sẵn toàn bộ đáp án làm cho kết quả ngay lúc đó và sự tự tin cao nhất, nhưng khả năng nhớ thấp nhất: học sinh nhận ra chứ không tự tạo ra, nên hồi hải mã có ít thứ để ghi và dopamine không có sai số dự đoán nào để đánh dấu. Một gợi ý sau khi học sinh đã thật sự thử giữ lại phần lớn việc tự tạo ra, đồng thời tránh được kiểu vật lộn vô ích xuất hiện khi bài quá khó. Khoảng cách giữa sự tự tin và khả năng nhớ lại sau một tuần chính là "ảo tưởng về năng lực" ở những người học xem đáp án trước.',
  codeEvidence:`<h2>4 · Bằng chứng: chụp ảnh não ở người lập trình đã cho thấy gì</h2>
      <table class="tbl">
        <tr><th>Nghiên cứu</th><th>Phương pháp</th><th>Nhiệm vụ</th><th>Phát hiện chính</th></tr>
        <tr><td>Siegmund et al., ICSE 2014</td><td>fMRI, 17 người tham gia</td><td>Hiểu các đoạn Java ngắn so với tìm lỗi cú pháp</td><td>Khi hiểu mã, các vùng BA 6, 21, 40, 44, 47 bên trái hoạt động: trí nhớ làm việc, chú ý và các vùng liên quan đến ngôn ngữ; gần như không thấy dấu hiệu của các vùng toán học.</td></tr>
        <tr><td>Siegmund et al., ESEC/FSE 2017</td><td>fMRI</td><td>Hiểu mã từ dưới lên so với từ trên xuống (có mốc gợi ý và cách trình bày)</td><td>Gợi ý về nghĩa giúp người lập trình dùng chiến lược từ trên xuống với mức kích hoạt thấp hơn: một dạng "hiệu quả thần kinh" đo được nhờ sự quen thuộc.</td></tr>
        <tr><td>Floyd, Santander &amp; Weimer, ICSE 2017</td><td>fMRI, 29 người tham gia</td><td>Rà soát mã so với rà soát văn xuôi</td><td>Một bộ phân loại tách được mã với văn xuôi từ dữ liệu não; càng nhiều kinh nghiệm, cách não biểu diễn mã và văn xuôi càng giống nhau.</td></tr>
        <tr><td>Peitek et al., TSE 2018; ICSE 2021</td><td>fMRI (+ theo dõi mắt)</td><td>Hiểu mã; các chỉ số độ phức tạp của mã</td><td>Lặp lại được các vùng của nghiên cứu 2014; các chỉ số về văn bản như số từ vựng phản ánh mức kích hoạt và tải nhận thức tốt hơn độ phức tạp cyclomatic.</td></tr>
        <tr><td>Castelhano et al., Scientific Reports 2019</td><td>fMRI</td><td>Lập trình viên chuyên gia tìm lỗi trong mã C</td><td>Tìm lỗi huy động thùy đảo trước và vỏ đai trước, phù hợp với một "cảm giác có lỗi" theo trực giác đến trước khi phân tích.</td></tr>
        <tr><td>Huang et al., ICSE 2019</td><td>fMRI và fNIRS</td><td>Thao tác trong đầu với cây và danh sách</td><td>Thao tác với cấu trúc dữ liệu dùng các vùng gắn với suy luận không gian, cho thấy lập trình liên quan đến kỹ năng không gian.</td></tr>
        <tr><td>Ivanova et al., eLife 2020</td><td>fMRI, Python và ScratchJr</td><td>Hiểu mã so với hiểu câu</td><td>Mã kích hoạt mạnh mạng điều hành đa dụng (trán và đỉnh); mạng ngôn ngữ phản ứng yếu. Không có "vùng mã" riêng.</td></tr>
        <tr><td>Liu et al., eLife 2020</td><td>fMRI</td><td>Hiểu mã so với suy luận logic</td><td>Hiểu mã trùng với suy luận logic hình thức ở mạng trán–đỉnh hơn là với các vùng ngôn ngữ.</td></tr>
        <tr><td>Krueger et al., ICSE 2020</td><td>fMRI</td><td>Viết mã so với viết văn xuôi</td><td>Viết mã và viết văn xuôi tạo ra các kiểu kích hoạt phân biệt được; viết mã dựa nhiều vào các vùng gắn với chú ý và trí nhớ làm việc hơn là ngôn ngữ.</td></tr>
        <tr><td>Prat et al., Scientific Reports 2020</td><td>Hành vi + EEG lúc nghỉ, 36 người lớn học Python</td><td>Yếu tố dự báo tốc độ học</td><td>Năng khiếu ngôn ngữ tự nhiên dự báo tốc độ học và độ chính xác tốt hơn khả năng tính toán; EEG lúc nghỉ và suy luận linh hoạt cũng dự báo kết quả.</td></tr>
        <tr><td>Fritz et al., ICSE 2014; Lee et al., BIBE 2016</td><td>EEG, theo dõi mắt, độ dẫn điện của da</td><td>Độ khó của nhiệm vụ và trình độ</td><td>Các tín hiệu tâm sinh lý phân loại được độ khó của nhiệm vụ và trình độ của người lập trình, là cơ sở để đo tải nhận thức khi lập trình.</td></tr>
        <tr><td>Prather et al., ICER 2024</td><td>Quan sát, người mới dùng AI tạo sinh</td><td>Giải bài với trợ lý LLM</td><td>Một số người mới tiến bộ, số khác gặp khó khăn về siêu nhận thức và có ảo tưởng về năng lực: khoảng cách giữa học sinh khá và yếu rộng ra.</td></tr>
        <tr><td>Denny, Leinonen et al., CACM 2024</td><td>Tổng quan</td><td>Dạy lập trình với AI tạo sinh</td><td>Chỉ ra các cơ hội và rủi ro của việc phụ thuộc quá mức; đề xuất dùng AI như một gia sư giữ lại phần tự giải quyết vấn đề của người học.</td></tr>
      </table>
      <h3>Khoa học nhận thức mà mô hình dựa vào</h3>
      <ul>
        <li><b>Hiệu ứng tự tạo ra</b> (Slamecka &amp; Graf 1978) và <b>hiệu ứng kiểm tra</b> (Roediger &amp; Karpicke 2006): thứ bạn tự làm ra hoặc tự nhớ lại được ghi nhớ tốt hơn nhiều so với thứ bạn đọc.</li>
        <li><b>Khó khăn có ích</b> (Bjork): những điều kiện làm chậm kết quả trước mắt thường giúp học lâu dài tốt hơn.</li>
        <li><b>Thất bại hữu ích</b> (Kapur): vật lộn trước rồi mới được giảng hiệu quả hơn giảng trước, miễn là sau đó có phần củng cố.</li>
        <li><b>Thuyết tải nhận thức</b> (Sweller): ví dụ mẫu và nhãn mục tiêu con (Margulieux) giảm tải ngoại lai cho người mới; giảm dần trợ giúp giữ lại tải hữu ích.</li>
        <li><b>Bài toán Parsons</b> (Ericson, Denny) và <b>lần vết trước khi viết</b> (Lister; Lopez et al. 2008; Xie et al. 2019): tự tạo ra trong khuôn khổ, xây lược đồ kiến thức với mức tải vừa sức.</li>
        <li><b>Chuyên môn là gom thành khối</b> (Chase &amp; Simon; Soloway &amp; Ehrlich 1984): chuyên gia nhìn thấy kế hoạch và mẫu ở chỗ người mới chỉ thấy từng dòng.</li>
      </ul>`,
  codeDesign:`<h2>5 · Từ mô hình đến nghiên cứu: giả thuyết kiểm chứng được và cách đo</h2>
      <h3>Các giả thuyết cho "cái giá của câu trả lời dễ"</h3>
      <ul>
        <li><b>H1 (tự tạo ra):</b> học sinh thử làm bài trước khi xem lời giải do AI tạo ra nhớ được nhiều hơn sau một tuần so với học sinh xem lời giải trước, dù kết quả ngay lúc đó bằng hoặc thấp hơn.</li>
        <li><b>H2 (tự đánh giá):</b> học sinh xem lời giải trước báo cáo mức tự tin cao hơn so với điểm bài kiểm tra sau đó (khoảng cách tự tin – kết quả lớn hơn).</li>
        <li><b>H3 (mức tham gia):</b> mức tham gia đo bằng sinh lý trong lúc thử (chỉ số EEG β/(α+θ), độ giãn đồng tử, fNIRS vùng trước trán) cao hơn ở điều kiện thử trước và dự báo khả năng nhớ về sau.</li>
        <li><b>H4 (chuyển giao):</b> học sinh thử trước giải bài chuyển giao gần (cùng mẫu, bề ngoài mới) tốt hơn; lợi thế thu hẹp ở các bài giống hệt.</li>
        <li><b>H5 (liều lượng):</b> gợi ý đưa ra sau khi học sinh đã thật sự thử giữ được phần lớn lợi thế về ghi nhớ, đồng thời giảm thời gian và sự bực bội; lời giải đầy đủ đưa trước khi thử thì không.</li>
      </ul>
      <h3>Những phép đo không cần máy chụp não</h3>
      <table class="tbl">
        <tr><th>Tín hiệu</th><th>Nó phản ánh điều gì</th><th>Công cụ thực tế</th></tr>
        <tr><td>Bài kiểm tra sau 1 tuần với câu chuyển giao gần và xa</td><td>việc học bền vững và hình thành lược đồ kiến thức</td><td>bài toán Parsons, lần vết và dự đoán, viết mã theo mô tả</td></tr>
        <tr><td>Tự chấm mức tự tin sau mỗi bài</td><td>khả năng tự đánh giá đúng (H2)</td><td>thang 1–7, so với điểm kiểm tra sau đó</td></tr>
        <tr><td>Nhật ký gõ phím và chỉnh sửa</td><td>công sức tự tạo ra, các quãng dừng, sao chép từ AI</td><td>tiện ích trong IDE hoặc ghi nhật ký trên trình soạn thảo web</td></tr>
        <tr><td>Theo dõi mắt</td><td>chiến lược đọc (tuần tự hay theo mốc), mức chú ý vào kết quả của AI</td><td>Tobii hoặc bộ theo dõi dùng webcam; thời gian nhìn vào mã so với khung chat</td></tr>
        <tr><td>Đường kính đồng tử</td><td>tải nhận thức và mức tỉnh táo do noradrenaline</td><td>thiết bị theo dõi mắt ở độ sáng cố định</td></tr>
        <tr><td>EEG (thiết bị phổ thông)</td><td>chỉ số tham gia, sóng theta vùng trán (trí nhớ làm việc), giảm sóng alpha</td><td>Muse hoặc Emotiv với MNE-Python; xem các dải sóng ở thẻ Mạng lưới</td></tr>
        <tr><td>fNIRS</td><td>lượng oxy ở vùng trước trán, dùng để ước lượng tải</td><td>fNIRS di động, như trong Huang et al. 2019</td></tr>
        <tr><td>Nói ra suy nghĩ và phỏng vấn sau buổi học</td><td>chiến lược, cảm giác đã hiểu, lý do hỏi AI</td><td>ghi lại buổi học rồi mã hóa nội dung</td></tr>
      </table>
      <h3>Một thiết kế tối giản</h3>
      <p>Thiết kế trong cùng nhóm, có đối trọng thứ tự: mỗi học sinh gặp các bài tập tương đương ở ba điều kiện (thử rồi nhận gợi ý, thử rồi xem lời giải đầy đủ, xem lời giải trước). Kiểm tra ngay, chấm mức tự tin, kiểm tra lại sau một tuần với các câu chuyển giao. Ghi nhật ký gõ phím và tương tác với AI; thêm theo dõi mắt hoặc EEG cho một nhóm nhỏ. Phân tích khả năng nhớ và tự đánh giá bằng mô hình hỗn hợp (học sinh và bài tập là hiệu ứng ngẫu nhiên). Đăng ký trước các giả thuyết ở trên.</p>
      <p style="font-size:12.5px;color:var(--muted)">Thẻ này không thu thập dữ liệu. Đây là công cụ để suy nghĩ khi thiết kế nghiên cứu, và các mô phỏng không thay thế được việc đo đạc.</p>`,
  codeCaveat:'Chụp ảnh não về lập trình là lĩnh vực còn trẻ, cỡ mẫu nhỏ, chủ yếu dùng các đoạn mã ngắn và người tham gia là người lớn. Tên vùng ở đây chỉ gần đúng (vùng Brodmann theo báo cáo của tác giả). Các mô phỏng thể hiện giả thuyết, không phải kết quả nghiên cứu.',
});

// Region labels of the side-view map: [name, what it does].
const AREAS={
  dlpfc:['Trước trán lưng bên','trí nhớ làm việc, lập kế hoạch'], ifg:['Trán dưới (BA 44/47)','cú pháp, gom thành khối'], sma:['Tiền vận động / SMA (BA 6)','sắp xếp các bước'],
  acc:['Vỏ đai trước','theo dõi lỗi và xung đột'], bg:['Hạch nền / dopamine','phần thưởng, thói quen'], ins:['Thùy đảo','"có gì đó sai"'],
  mtg:['Thái dương giữa (BA 21)','nghĩa của tên gọi'], ipl:['Đỉnh dưới (BA 40)','kết hợp ký hiệu, chú ý'], spatial:['Đỉnh phải (phía bên kia)','suy luận không gian'],
  v1:['Vỏ não thị giác','đọc màn hình'], hip:['Hồi hải mã','ký ức mới'], dmn:['Mạng mặc định (mặt trong)','nghĩ vẩn vơ'],
};
V.data.CAREAS=function(src){ for(const id in AREAS){ if(src[id]){ src[id].n=AREAS[id][0]; src[id].sub=AREAS[id][1]; } } return src; };

// Task × learner descriptions: [title, what the brain does, what the student feels, evidence].
const STATES={
read:{
 novice:['Đọc và lần vết mã · người mới','Mạng điều hành (trước trán lưng bên + đỉnh dưới) chạy gần hết công suất để giữ giá trị các biến; vùng trán dưới và thái dương giữa giải mã tên gọi và cú pháp; vùng tiền vận động mô phỏng việc chạy chương trình. Não kích hoạt mạnh và trên diện rộng, còn hồi hải mã bận lưu lại ví dụ.','Học sinh cảm thấy: "Mình phải giữ mọi thứ trong đầu cùng lúc." Mỗi biến thêm vào và mỗi cái tên lạ lại làm tải tăng lên.','Siegmund và cs. 2014; Ivanova và cs. 2020; Peitek và cs. 2021.'],
 expert:['Đọc và lần vết mã · chuyên gia','Cùng đoạn mã ấy tạo ra mức kích hoạt thấp hơn nhiều: các mốc quen thuộc dẫn mắt, các khối thay cho từng dòng, và vùng ngôn ngữ xử lý mã gần như văn xuôi quen thuộc. Vỏ não trước trán chỉ hoạt động nhẹ.','Chuyên gia cảm thấy: "lọc, rồi cộng, rồi in ra". Không phải giữ gì trong đầu, chỉ cần nhận ra.','Siegmund và cs. 2017 (hiệu quả thần kinh); Floyd và cs. 2017 (mã trở nên giống ngôn ngữ).']},
debug:{
 novice:['Tìm một lỗi · người mới','Vỏ đai trước ghi nhận xung đột giữa kết quả mong đợi và kết quả thực tế, vỏ não trước trán đặt ra các giả thuyết, và người mới phải lần từng dòng vì chưa có "cảm giác có lỗi" theo trực giác. Trí nhớ làm việc chạm giới hạn và sự bực bội làm cortisol tăng.','"Lẽ ra nó phải chạy. Mình không biết nhìn vào đâu." Dòng nào cũng đáng nghi.','Castelhano và cs. 2019 (tín hiệu thùy đảo của chuyên gia không có ở người mới); Fritz và cs. 2014 (tải đo bằng tín hiệu sinh lý).'],
 expert:['Tìm một lỗi · chuyên gia','Thùy đảo và vỏ đai trước đánh dấu dòng lỗi ngay khi mắt lướt qua, trước cả khi phân tích. Việc kiểm tra lại diễn ra nhanh; tải lên vỏ não trước trán ở mức vừa phải.','"Dòng này có mùi sai." Rồi một lần kiểm tra ngắn xác nhận điều đó.','Castelhano và cs. 2019.']},
write:{
 novice:['Viết mã từ đề bài · người mới','Lập các mục tiêu con, lấy mẫu đã học từ hồi hải mã, lắp cú pháp ở vỏ trán dưới và gõ phím, tất cả cùng tranh nhau trí nhớ làm việc. Đây là nhiệm vụ có tải cao nhất và cũng học được nhiều nhất: học sinh tự tạo ra mọi thứ.','"Mình biết nó cần làm gì, nhưng không biết bắt đầu từ đâu." Mỗi mục tiêu con viết xong là một thành công nhỏ.','Krueger và cs. 2020 (viết mã dùng các vùng chú ý và trí nhớ làm việc); Margulieux (nhãn mục tiêu con); hiệu ứng tự tạo ra.'],
 expert:['Viết mã từ đề bài · chuyên gia','Các khối được lấy ra như thói quen từ hạch nền và được vỏ tiền vận động xếp thứ tự; cú pháp đã thành tự động. Vỏ não trước trán dành sức cho các quyết định thiết kế thay vì cho dòng tiếp theo.','"Lặp, cộng dồn, trả về." Đôi tay đi trước cả suy nghĩ có ý thức.','Chase & Simon (gom thành khối); Soloway & Ehrlich 1984 (các "kế hoạch" lập trình).']},
data:{
 novice:['Thao tác với cấu trúc dữ liệu · người mới','Xoay một cái cây trong đầu hay đi dọc một danh sách liên kết huy động các vùng suy luận không gian ở vỏ não đỉnh, nhất là bên phải, cùng với mạng điều hành. Học sinh có kỹ năng không gian yếu hơn thấy phần này khó nhất, và luyện kỹ năng không gian có giúp ích.','"Giờ con trỏ chỉ vào đâu?" Học sinh vẽ các ô và mũi tên ra giấy.','Huang và cs. 2019 (fMRI/fNIRS); Cooper và cs. 2015 (luyện kỹ năng không gian cải thiện kết quả khóa lập trình đầu tiên).'],
 expert:['Thao tác với cấu trúc dữ liệu · chuyên gia','Cấu trúc là một hình quen thuộc với các thao tác quen thuộc; các vùng không gian vẫn hoạt động nhưng mạng điều hành hầu như không bị tải.','"Đây là một phép xoay." Một bức hình, không phải một chuỗi bước.','Huang và cs. 2019.']},
ai:{
 novice:['Đọc một lời giải hoàn chỉnh trước khi thử · người mới','Vùng thị giác và ngôn ngữ đọc đáp án trôi chảy; mạng điều hành chỉ hoạt động nhẹ, hồi hải mã ghi lại yếu, dopamine không có sai số dự đoán nào để báo, và mạng mặc định bắt đầu nghĩ vẩn vơ. Cảm giác giống như đã hiểu.','"Ừ, hợp lý đấy." Một tuần sau: "Mình từng biết cái này… nó thế nào nhỉ?"','Prather và cs. 2024 (ảo tưởng về năng lực); Roediger & Karpicke 2006; Slamecka & Graf 1978.'],
 expert:['Đọc một lời giải hoàn chỉnh · chuyên gia','Chuyên gia đọc lời giải để đối chiếu với kế hoạch của chính mình: hồi hải mã so sánh, vỏ đai trước đánh dấu chỗ khác biệt, và đáp án được gắn vào lược đồ kiến thức sẵn có. Với họ, đọc lời giải là cách học hiệu quả.','"À, họ dùng từ điển thay cho hai danh sách." Chuyên gia rút ra đúng một ý mới.','Hiệu ứng đảo ngược theo trình độ (Kalyuga): ví dụ mẫu giúp người mới nhiều nhất và giúp chuyên gia ít nhất.']},
};
V.data.CSTATES=function(src){ for(const task in STATES){ for(const level in STATES[task]){ const st=src[task]&&src[task][level]; if(!st) continue; const v=STATES[task][level]; st.t=v[0]; st.text=v[1]; st.feel=v[2]; st.ev=v[3]; } } return src; };
})();
