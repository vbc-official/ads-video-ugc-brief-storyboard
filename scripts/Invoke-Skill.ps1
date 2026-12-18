<#
.SYNOPSIS
PowerShell runner for standalone skill repository ads-video-ugc-brief-storyboard.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/ads-video-ugc-brief-storyboard'
)

$ErrorActionPreference = 'Stop'
$SkillId = '148'
$SkillSlug = 'ads-video-ugc-brief-storyboard'
$RepoUrl = 'https://github.com/vbc-official/ads-video-ugc-brief-storyboard.git'

$RequiredInputs = @(
    @{ Field = 'Thông tin sản phẩm & Góc tiếp cận'; Detail = 'Sản phẩm, USP chính cần làm nổi bật và góc Hook đã chọn.' },
    @{ Field = 'Chân dung KOC / Người lên hình'; Detail = 'Độ tuổi, phong cách, bối cảnh quay (phòng ngủ, văn phòng, ngoài trời, bếp) phù hợp với khách hàng mục tiêu.' },
    @{ Field = 'Thời lượng & Nền tảng đích'; Detail = '15s, 25s hay 30s; chạy trên TikTok, Reels hay YouTube Shorts.' },
    @{ Field = 'Yêu cầu bắt buộc (Mandatories)'; Detail = 'Cận cảnh kết cấu/tính năng sản phẩm, ưu đãi cần nhắc tới, những điều cấm kỵ không được nói.' }
)
$Checklist = @(
    'Tài liệu Creative Brief 1 trang chuẩn gửi KOC/Creator (Mục tiêu, Thông điệp, Safe Zone, Yêu cầu kỹ thuật, Do''s & Don''ts).',
    'Bảng Storyboard chi tiết từng giây (Thời lượng | Cảnh quay & Hành động | Lời thoại | Text Overlay).',
    '3 kịch bản Hook 3 giây thay thế để quay dự phòng test A/B.',
    'Checklist nghiệm thu video đầu ra trước khi đưa vào chạy Ads.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Viết Brief và Storyboard video quảng cáo UGC 15-30 giây'
            Category = 'Quảng cáo Trả phí Đa kênh (Paid Ads & Growth)'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
