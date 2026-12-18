#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
