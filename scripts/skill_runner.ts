import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "148",
  "slug": "ads-video-ugc-brief-storyboard",
  "title": "Viết Brief và Storyboard video quảng cáo UGC 15-30 giây",
  "description": "Soạn thảo Creative Brief và Storyboard chi tiết từng cảnh (Shot-by-shot) cho video quảng cáo phong cách UGC (User-Generated Content) 15-30 giây dành cho KOC/Creator hoặc đội quay dựng in-house.",
  "category": "Quảng cáo Trả phí Đa kênh (Paid Ads & Growth)",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Thông tin sản phẩm & Góc tiếp cận",
      "detail": "Sản phẩm, USP chính cần làm nổi bật và góc Hook đã chọn."
    },
    {
      "field": "Chân dung KOC / Người lên hình",
      "detail": "Độ tuổi, phong cách, bối cảnh quay (phòng ngủ, văn phòng, ngoài trời, bếp) phù hợp với khách hàng mục tiêu."
    },
    {
      "field": "Thời lượng & Nền tảng đích",
      "detail": "15s, 25s hay 30s; chạy trên TikTok, Reels hay YouTube Shorts."
    },
    {
      "field": "Yêu cầu bắt buộc (Mandatories)",
      "detail": "Cận cảnh kết cấu/tính năng sản phẩm, ưu đãi cần nhắc tới, những điều cấm kỵ không được nói."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác định mục tiêu Brief và yêu cầu kỹ thuật quay dựng",
      "actions": [
        "Ghi rõ mục tiêu video (thu hút chuyển đổi trực tiếp, không phải video review nghệ thuật dài dòng), tỷ lệ khung hình dọc 9:16 (1080x1920), ánh sáng tự nhiên rõ mặt và sản phẩm, âm thanh thu rõ không tạp âm.",
        "Quy định vùng an toàn (Safe Zone): không đặt Text Overlay sát mép dưới (25% dưới) và sát lề phải (15% phải) để tránh bị giao diện TikTok/Reels che mất."
      ]
    },
    {
      "stepTitle": "Thiết kế 2-3 phương án Hook 3 giây (0s - 3s)",
      "actions": [
        "Yêu cầu Creator quay tối thiểu 2-3 đoạn mở đầu 3 giây khác nhau cho cùng 1 thân video để phục vụ A/B Test.",
        "Kết hợp cả 3 yếu tố trong 3 giây đầu: Chuyển động tay/hành động bất ngờ + Câu nói đánh trúng vấn đề + Dòng chữ (Text Hook) to rõ ở nửa trên màn hình."
      ]
    },
    {
      "stepTitle": "Viết Storyboard chi tiết theo từng phân cảnh (Shot-by-shot)",
      "actions": [
        "Cảnh 1 (0-3s): Hook. Cảnh 2 (3-8s): Nêu nỗi đau thực tế bằng ngôn ngữ đời thường. Cảnh 3 (8-18s): Đưa sản phẩm vào giải quyết, quay B-roll cận cảnh quá trình sử dụng/demo hiệu quả.",
        "Cảnh 4 (18-25s): Kết quả sau khi dùng hoặc bằng chứng tin cậy. Cảnh 5 (25-30s): CTA rõ ràng chỉ tay vào giỏ hàng hoặc hướng dẫn bấm nút đăng ký kèm ưu đãi."
      ]
    },
    {
      "stepTitle": "Soạn hướng dẫn diễn xuất và quy tắc dựng nhịp nhanh (Pacing)",
      "actions": [
        "Yêu cầu nhịp cắt cảnh nhanh (mỗi 2-3 giây đổi góc máy hoặc chèn B-roll), cắt bỏ toàn bộ khoảng lặng lấy hơi (Jump-cuts) để giữ Hold Rate.",
        "Nhấn mạnh phong cách nói chuyện tự nhiên như đang chia sẻ với bạn bè, tránh đọc thuộc lòng như phát thanh viên."
      ]
    },
    {
      "stepTitle": "Quy định bàn giao file sạch và quyền chạy quảng cáo",
      "actions": [
        "Yêu cầu Creator giao cả file video hoàn chỉnh (có/không có chữ) và các clip quay thô (Raw Footage) nếu cần đội Media chỉnh sửa lại Hook.",
        "Thỏa thuận rõ thời hạn cấp mã Spark Ads / quyền chạy Paid Ads (ví dụ 90 ngày hoặc 365 ngày) trong hợp đồng/booking."
      ]
    }
  ],
  "rules": [
    "Nhịp độ vàng của video UGC chuyển đổi: Thay đổi khung hình/góc quay/B-roll mỗi 2-3 giây (tối thiểu 6-10 cảnh trong 1 video 25-30s).",
    "Tỷ lệ Safe Zone 9:16: Giữ toàn bộ chữ và điểm nhấn quan trọng trong vùng trung tâm (cách trên 15%, cách dưới 25%, cách phải 15%).",
    "Quy tắc 1 Body x 3 Hooks: Chỉ tốn thêm 10% công sức quay nhưng tăng gấp 3x cơ hội tìm ra Winning Ad."
  ],
  "pitfalls": [
    "Để KOC tự quay mở đầu bằng câu 'Hello mọi người, hôm nay mình lại unbox một món đồ...' mất hết 5 giây đầu khiến người xem lướt qua ngay.",
    "Chèn chữ phụ đề quá nhỏ hoặc đặt sát đáy màn hình bị thanh mô tả/giỏ hàng TikTok che kín.",
    "Quên thỏa thuận quyền lấy mã Spark Ads và file raw không chữ trước khi thanh toán cho Creator."
  ],
  "checklist": [
    "Tài liệu Creative Brief 1 trang chuẩn gửi KOC/Creator (Mục tiêu, Thông điệp, Safe Zone, Yêu cầu kỹ thuật, Do's & Don'ts).",
    "Bảng Storyboard chi tiết từng giây (Thời lượng | Cảnh quay & Hành động | Lời thoại | Text Overlay).",
    "3 kịch bản Hook 3 giây thay thế để quay dự phòng test A/B.",
    "Checklist nghiệm thu video đầu ra trước khi đưa vào chạy Ads."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
