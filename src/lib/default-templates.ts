/**
 * Template có sẵn khi cài mới (giá trị mặc định của storage.local.templates), theo ngôn ngữ giao diện.
 * Chỉ dùng khi chưa có khoá `templates` — người dùng xoá/sửa thì không bị ghi đè hay dịch lại.
 */
import type { Lang } from './i18n';
import type { Template } from './storage';

const VI: Template[] = [
  {
    id: 'builtin-interview-accept',
    name: 'Phỏng vấn – Xác nhận tham gia',
    subject: 'Xác nhận tham gia phỏng vấn vị trí {{vị_trí}} – {{họ_tên}}',
    body: [
      '<p>Kính gửi anh/chị {{name}},</p>',
      '<p>Em xin chân thành cảm ơn anh/chị và {{công_ty}} đã dành thời gian xem xét hồ sơ và mời em tham gia phỏng vấn cho vị trí <b>{{vị_trí}}</b>.</p>',
      '<p>Em xin xác nhận sẽ tham gia buổi phỏng vấn theo thông tin sau:</p>',
      '<ul><li><b>Thời gian:</b> {{thời_gian}}</li><li><b>Hình thức / địa điểm:</b> {{địa_điểm}}</li></ul>',
      '<p>Nếu cần em chuẩn bị thêm tài liệu hoặc thông tin nào trước buổi phỏng vấn, anh/chị vui lòng cho em biết. Em rất mong được trao đổi thêm với anh/chị về công việc và về cách em có thể đóng góp cho đội ngũ.</p>',
      '<p>Trân trọng,<br>{{họ_tên}}<br>{{số_điện_thoại}}</p>',
    ].join(''),
  },
  {
    id: 'builtin-interview-reschedule',
    name: 'Phỏng vấn – Đề nghị đổi lịch',
    subject: 'Đề nghị điều chỉnh lịch phỏng vấn vị trí {{vị_trí}} – {{họ_tên}}',
    body: [
      '<p>Kính gửi anh/chị {{name}},</p>',
      '<p>Em xin cảm ơn anh/chị đã sắp xếp buổi phỏng vấn cho vị trí <b>{{vị_trí}}</b> tại {{công_ty}}.</p>',
      '<p>Rất tiếc, vào thời gian đã hẹn ({{thời_gian}}) em có việc đột xuất không thể sắp xếp được. Em rất mong được tham gia phỏng vấn và xin phép đề xuất một trong các khung giờ sau:</p>',
      '<ul><li>{{khung_giờ_1}}</li><li>{{khung_giờ_2}}</li></ul>',
      '<p>Nếu các khung giờ trên chưa phù hợp, em sẵn sàng điều chỉnh theo lịch của anh/chị. Em thành thật xin lỗi vì sự bất tiện này và cảm ơn anh/chị đã thông cảm.</p>',
      '<p>Trân trọng,<br>{{họ_tên}}<br>{{số_điện_thoại}}</p>',
    ].join(''),
  },
  {
    id: 'builtin-interview-decline',
    name: 'Phỏng vấn – Từ chối lời mời',
    subject: 'Phản hồi lời mời phỏng vấn vị trí {{vị_trí}} – {{họ_tên}}',
    body: [
      '<p>Kính gửi anh/chị {{name}},</p>',
      '<p>Em xin chân thành cảm ơn anh/chị và {{công_ty}} đã quan tâm đến hồ sơ của em và gửi lời mời phỏng vấn cho vị trí <b>{{vị_trí}}</b>.</p>',
      '<p>Sau khi cân nhắc kỹ, em xin phép không tiếp tục tham gia quá trình tuyển dụng lần này do {{lý_do}}. Em rất tiếc vì không thể tham gia và mong anh/chị thông cảm.</p>',
      '<p>Em đánh giá cao sự chuyên nghiệp của anh/chị trong quá trình trao đổi, và hy vọng sẽ có dịp hợp tác cùng {{công_ty}} trong tương lai.</p>',
      '<p>Chúc anh/chị và đội ngũ nhiều thành công.</p>',
      '<p>Trân trọng,<br>{{họ_tên}}<br>{{số_điện_thoại}}</p>',
    ].join(''),
  },
  {
    id: 'builtin-interview-thanks',
    name: 'Phỏng vấn – Cảm ơn sau buổi phỏng vấn',
    subject: 'Cảm ơn anh/chị về buổi phỏng vấn vị trí {{vị_trí}} – {{họ_tên}}',
    body: [
      '<p>Kính gửi anh/chị {{name}},</p>',
      '<p>Em xin cảm ơn anh/chị đã dành thời gian trao đổi với em trong buổi phỏng vấn vị trí <b>{{vị_trí}}</b> vào {{thời_gian}}.</p>',
      '<p>Qua buổi trao đổi, em hiểu rõ hơn về công việc cũng như định hướng của đội ngũ, đặc biệt là {{điểm_ấn_tượng}}. Điều đó càng khiến em mong muốn được đồng hành cùng {{công_ty}}.</p>',
      '<p>Nếu anh/chị cần thêm thông tin nào từ phía em, em luôn sẵn sàng bổ sung. Em mong sớm nhận được phản hồi từ anh/chị.</p>',
      '<p>Trân trọng,<br>{{họ_tên}}<br>{{số_điện_thoại}}</p>',
    ].join(''),
  },
  {
    id: 'builtin-interview-feedback',
    name: 'Phỏng vấn – Xin feedback sau phỏng vấn',
    subject: 'Xin ý kiến phản hồi sau buổi phỏng vấn vị trí {{vị_trí}} – {{họ_tên}}',
    body: [
      '<p>Kính gửi anh/chị {{name}},</p>',
      '<p>Em xin cảm ơn anh/chị đã tạo cơ hội cho em tham gia phỏng vấn vị trí <b>{{vị_trí}}</b> tại {{công_ty}} vào {{thời_gian}}.</p>',
      '<p>Em luôn mong muốn hoàn thiện bản thân, vì vậy nếu thuận tiện, em rất mong nhận được đôi lời nhận xét của anh/chị về buổi phỏng vấn, chẳng hạn:</p>',
      '<ul><li>Những điểm em đã thể hiện tốt;</li><li>Những kỹ năng hoặc kiến thức em nên cải thiện thêm;</li><li>Kết quả hoặc các bước tiếp theo của quá trình tuyển dụng (nếu có).</li></ul>',
      '<p>Dù kết quả thế nào, những góp ý của anh/chị sẽ rất có giá trị với em. Em xin cảm ơn anh/chị đã dành thời gian.</p>',
      '<p>Trân trọng,<br>{{họ_tên}}<br>{{số_điện_thoại}}</p>',
    ].join(''),
  },
];

const EN: Template[] = [
  {
    id: 'builtin-interview-accept',
    name: 'Interview – Confirm attendance',
    subject: 'Interview confirmation: {{position}} – {{full_name}}',
    body: [
      '<p>Dear {{name}},</p>',
      '<p>Thank you for reviewing my application and inviting me to interview with {{company}} for the <b>{{position}}</b> position.</p>',
      '<p>I am pleased to confirm that I will attend the interview as follows:</p>',
      '<ul><li><b>Time:</b> {{time}}</li><li><b>Format / location:</b> {{location}}</li></ul>',
      '<p>Please let me know if you need any documents or information from me beforehand. I look forward to discussing the role and how I can contribute to your team.</p>',
      '<p>Kind regards,<br>{{full_name}}<br>{{phone_number}}</p>',
    ].join(''),
  },
  {
    id: 'builtin-interview-reschedule',
    name: 'Interview – Ask to reschedule',
    subject: 'Request to reschedule interview: {{position}} – {{full_name}}',
    body: [
      '<p>Dear {{name}},</p>',
      '<p>Thank you for arranging an interview for the <b>{{position}}</b> position at {{company}}.</p>',
      '<p>Unfortunately, something unexpected has come up and I am unable to attend at the agreed time ({{time}}). I would still very much like to interview for the role. Would one of these times work for you?</p>',
      '<ul><li>{{time_slot_1}}</li><li>{{time_slot_2}}</li></ul>',
      '<p>If neither suits you, I am happy to fit in with your schedule. I apologize for the inconvenience and appreciate your understanding.</p>',
      '<p>Kind regards,<br>{{full_name}}<br>{{phone_number}}</p>',
    ].join(''),
  },
  {
    id: 'builtin-interview-decline',
    name: 'Interview – Decline invitation',
    subject: 'Interview invitation: {{position}} – {{full_name}}',
    body: [
      '<p>Dear {{name}},</p>',
      '<p>Thank you for your interest in my application and for inviting me to interview with {{company}} for the <b>{{position}}</b> position.</p>',
      '<p>After careful consideration, I have decided not to continue with the hiring process at this time due to {{reason}}. I am sorry that I cannot take part and hope you understand.</p>',
      '<p>I appreciate how professional you have been throughout, and I hope there will be an opportunity to work with {{company}} in the future.</p>',
      '<p>I wish you and your team every success.</p>',
      '<p>Kind regards,<br>{{full_name}}<br>{{phone_number}}</p>',
    ].join(''),
  },
  {
    id: 'builtin-interview-thanks',
    name: 'Interview – Thank you',
    subject: 'Thank you for the interview: {{position}} – {{full_name}}',
    body: [
      '<p>Dear {{name}},</p>',
      '<p>Thank you for taking the time to speak with me about the <b>{{position}}</b> position on {{time}}.</p>',
      '<p>Our conversation gave me a better understanding of the role and the direction of your team, especially {{highlight}}. It made me even more interested in joining {{company}}.</p>',
      '<p>If you need any more information from me, I am happy to provide it. I look forward to hearing from you.</p>',
      '<p>Kind regards,<br>{{full_name}}<br>{{phone_number}}</p>',
    ].join(''),
  },
  {
    id: 'builtin-interview-feedback',
    name: 'Interview – Ask for feedback',
    subject: 'Request for interview feedback: {{position}} – {{full_name}}',
    body: [
      '<p>Dear {{name}},</p>',
      '<p>Thank you for the opportunity to interview for the <b>{{position}}</b> position at {{company}} on {{time}}.</p>',
      '<p>I am always looking to improve, so if it is convenient, I would be grateful for any feedback on the interview, such as:</p>',
      '<ul><li>What I did well;</li><li>Skills or knowledge I should work on;</li><li>The result or the next steps in the hiring process, if any.</li></ul>',
      '<p>Whatever the outcome, your comments would be very valuable to me. Thank you for your time.</p>',
      '<p>Kind regards,<br>{{full_name}}<br>{{phone_number}}</p>',
    ].join(''),
  },
];

/** Bản sao mới mỗi lần gọi, để nơi dùng sửa được mà không ảnh hưởng bộ gốc. */
export function defaultTemplates(lang: Lang): Template[] {
  return structuredClone(lang === 'vi' ? VI : EN);
}
