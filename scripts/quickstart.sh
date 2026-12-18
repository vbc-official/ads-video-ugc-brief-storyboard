#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="148"
SKILL_SLUG="ads-video-ugc-brief-storyboard"
REPO_URL="https://github.com/vbc-official/ads-video-ugc-brief-storyboard.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông tin sản phẩm & Góc tiếp cận" "Sản phẩm, USP chính cần làm nổi bật và góc Hook đã chọn."
  printf '  - %s: %s\n' "Chân dung KOC / Người lên hình" "Độ tuổi, phong cách, bối cảnh quay (phòng ngủ, văn phòng, ngoài trời, bếp) phù hợp với khách hàng mục tiêu."
  printf '  - %s: %s\n' "Thời lượng & Nền tảng đích" "15s, 25s hay 30s; chạy trên TikTok, Reels hay YouTube Shorts."
  printf '  - %s: %s\n' "Yêu cầu bắt buộc (Mandatories)" "Cận cảnh kết cấu/tính năng sản phẩm, ưu đãi cần nhắc tới, những điều cấm kỵ không được nói."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Tài liệu Creative Brief 1 trang chuẩn gửi KOC/Creator (Mục tiêu, Thông điệp, Safe Zone, Yêu cầu kỹ thuật, Do's & Don'ts)."
  printf '%s\n' "2. [ ] Bảng Storyboard chi tiết từng giây (Thời lượng | Cảnh quay & Hành động | Lời thoại | Text Overlay)."
  printf '%s\n' "3. [ ] 3 kịch bản Hook 3 giây thay thế để quay dự phòng test A/B."
  printf '%s\n' "4. [ ] Checklist nghiệm thu video đầu ra trước khi đưa vào chạy Ads."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
