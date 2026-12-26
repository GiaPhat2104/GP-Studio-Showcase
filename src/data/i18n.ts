import type { Language, TemplateCategory } from '../types/studio';

export interface StudioTranslation {
  nav: {
    showcase: string;
    features: string;
    contact: string;
    cta: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleAccent: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    medallionRole: string;
    stats: Array<{ value: string; label: string }>;
  };
  showcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: Record<TemplateCategory, string>;
    previewBtn: string;
    consultBtn: string;
    fpsLabel: string;
    scoreLabel: string;
    modal: {
      desktop: string;
      mobile: string;
      accentLabel: string;
      stackLabel: string;
      featuresLabel: string;
      ctaZalo: string;
      close: string;
    };
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    globeHint: string;
    cards: {
      zalo: string;
      phone: string;
      email: string;
    };
    form: {
      name: string;
      namePlaceholder: string;
      template: string;
      message: string;
      messagePlaceholder: string;
      sendZalo: string;
      sendEmail: string;
    };
  };
  footer: {
    tagline: string;
    localTime: string;
    backToTop: string;
    rights: string;
  };
}

export const I18N: Record<Language, StudioTranslation> = {
  vi: {
    nav: {
      showcase: 'Bộ sưu tập',
      features: 'Công nghệ',
      contact: 'Liên hệ',
      cta: 'Tư vấn ngay',
    },
    hero: {
      badge: 'GP Studio Showcase System · 60 FPS Motion',
      titleLine1: 'Thiết kế web',
      titleAccent: 'Đa phong cách',
      titleLine2: 'mượt mà chuẩn 60 FPS',
      subtitle:
        'Khám phá 6 hệ giao diện Portfolio, Agency & SaaS được chế tác riêng bởi GP DIGITAL — hỗ trợ xem trước trực tiếp, đổi màu nhấn tức thì và đa ngôn ngữ VI / EN / JA.',
      primaryCta: 'Khám phá mẫu giao diện',
      secondaryCta: 'Đặt tư vấn 1:1',
      medallionRole: 'Creative Web & AI Studio',
      stats: [
        { value: '6', label: 'Phong cách tinh tuyển' },
        { value: '60 FPS', label: 'Chuyển động mượt' },
        { value: '99+', label: 'Điểm hiệu suất' },
        { value: '3', label: 'Ngôn ngữ VI/EN/JA' },
      ],
    },
    showcase: {
      eyebrow: 'Curated Templates',
      title: 'Bộ sưu tập giao diện nổi bật',
      subtitle:
        'Chọn danh mục để lọc nhanh hoặc mở Live Preview để thử chế độ Desktop/Mobile và đổi bảng màu nhấn theo thời gian thực.',
      categories: {
        all: 'Tất cả',
        portfolio: 'Portfolio',
        saas: 'SaaS / AI',
        agency: 'Agency',
        editorial: 'Editorial',
      },
      previewBtn: 'Live Preview',
      consultBtn: 'Chọn mẫu này',
      fpsLabel: 'FPS',
      scoreLabel: 'LH',
      modal: {
        desktop: 'Desktop',
        mobile: 'Mobile',
        accentLabel: 'Màu nhấn trực tiếp',
        stackLabel: 'Công nghệ',
        featuresLabel: 'Điểm nổi bật',
        ctaZalo: 'Nhận báo giá mẫu này qua Zalo',
        close: 'Đóng',
      },
    },
    features: {
      eyebrow: 'Engineering Craft',
      title: 'Tiêu chuẩn kỹ thuật phía sau vẻ đẹp',
      subtitle:
        'Không chỉ ấn tượng ở giây đầu tiên — mỗi hệ giao diện đều được tối ưu hiệu suất, accessibility và sẵn sàng triển khai thực tế.',
    },
    contact: {
      eyebrow: 'Global Ready · Connect',
      title: 'Sẵn sàng dựng giao diện mang dấu ấn riêng?',
      subtitle:
        'Kết nối trực tiếp với Nguyễn Phan Gia Phát qua Zalo, Hotline hoặc Email để nhận bản demo phù hợp ngành hàng của bạn.',
      globeHint: 'Kéo để xoay quả địa cầu 3D',
      cards: {
        zalo: 'Chat Zalo nhanh',
        phone: 'Hotline trực tiếp',
        email: 'Gửi Email',
      },
      form: {
        name: 'Tên của bạn',
        namePlaceholder: 'VD: Minh Anh',
        template: 'Mẫu giao diện quan tâm',
        message: 'Ý tưởng / yêu cầu ngắn',
        messagePlaceholder: 'Chia sẻ ngành hàng, phong cách màu sắc hoặc tính năng mong muốn...',
        sendZalo: 'Gửi nhanh qua Zalo',
        sendEmail: 'Mở Email soạn sẵn',
      },
    },
    footer: {
      tagline: 'Hệ thống trưng bày giao diện sáng tạo, hiệu suất cao của GP DIGITAL.',
      localTime: 'TP.HCM (GMT+7)',
      backToTop: 'Lên đầu trang',
      rights: 'Bảo lưu mọi quyền.',
    },
  },
  en: {
    nav: {
      showcase: 'Showcase',
      features: 'Engineering',
      contact: 'Contact',
      cta: 'Let’s Talk',
    },
    hero: {
      badge: 'GP Studio Showcase System · 60 FPS Motion',
      titleLine1: 'Multi-style web',
      titleAccent: 'Experiences',
      titleLine2: 'crafted at 60 FPS',
      subtitle:
        'Explore 6 curated Portfolio, Agency & SaaS design systems engineered by GP DIGITAL — with interactive live previews, instant accent switching, and VI / EN / JA support.',
      primaryCta: 'Explore Templates',
      secondaryCta: 'Book Consultation',
      medallionRole: 'Creative Web & AI Studio',
      stats: [
        { value: '6', label: 'Curated Styles' },
        { value: '60 FPS', label: 'Fluid Motion' },
        { value: '99+', label: 'Perf Target' },
        { value: '3', label: 'Languages VI/EN/JA' },
      ],
    },
    showcase: {
      eyebrow: 'Curated Templates',
      title: 'Featured design systems',
      subtitle:
        'Filter by category or launch the Live Preview modal to toggle Desktop/Mobile frames and test accent palettes in real time.',
      categories: {
        all: 'All',
        portfolio: 'Portfolio',
        saas: 'SaaS / AI',
        agency: 'Agency',
        editorial: 'Editorial',
      },
      previewBtn: 'Live Preview',
      consultBtn: 'Use This Style',
      fpsLabel: 'FPS',
      scoreLabel: 'LH',
      modal: {
        desktop: 'Desktop',
        mobile: 'Mobile',
        accentLabel: 'Live Accent Color',
        stackLabel: 'Stack',
        featuresLabel: 'Highlights',
        ctaZalo: 'Request Quote on Zalo',
        close: 'Close',
      },
    },
    features: {
      eyebrow: 'Engineering Craft',
      title: 'Built for speed, clarity, and polish',
      subtitle:
        'Beyond visual flair, every showcase template balances crisp motion, accessibility, and production-ready deployment.',
    },
    contact: {
      eyebrow: 'Global Ready · Connect',
      title: 'Ready to craft your signature site?',
      subtitle:
        'Reach out directly to Nguyễn Phan Gia Phát via Zalo, phone, or email for a tailored demo and project roadmap.',
      globeHint: 'Drag to rotate the 3D globe',
      cards: {
        zalo: 'Quick Zalo Chat',
        phone: 'Direct Hotline',
        email: 'Send Email',
      },
      form: {
        name: 'Your Name',
        namePlaceholder: 'e.g. Alex Nguyen',
        template: 'Preferred Template',
        message: 'Short Brief',
        messagePlaceholder: 'Tell me about your brand, industry, or desired timeline...',
        sendZalo: 'Send via Zalo',
        sendEmail: 'Draft Email',
      },
    },
    footer: {
      tagline: 'High-craft, performance-first web showcase system by GP DIGITAL.',
      localTime: 'Ho Chi Minh (GMT+7)',
      backToTop: 'Back to top',
      rights: 'All rights reserved.',
    },
  },
  ja: {
    nav: {
      showcase: 'ギャラリー',
      features: '技術設計',
      contact: 'お問い合わせ',
      cta: '相談する',
    },
    hero: {
      badge: 'GP Studio Showcase System · 60 FPS Motion',
      titleLine1: '多彩なWebデザインを',
      titleAccent: '60 FPSで',
      titleLine2: '美しく体験する',
      subtitle:
        'GP DIGITALが制作した6つの厳選ポートフォリオ・エージェンシー・SaaSデザインシステム。ライブプレビュー、配色切替、VI/EN/JA多言語対応を備えています。',
      primaryCta: 'テンプレートを見る',
      secondaryCta: '1対1相談を予約',
      medallionRole: 'クリエイティブWeb & AIスタジオ',
      stats: [
        { value: '6', label: '厳選スタイル' },
        { value: '60 FPS', label: '滑らかな描画' },
        { value: '99+', label: '高パフォーマンス' },
        { value: '3', label: '対応言語' },
      ],
    },
    showcase: {
      eyebrow: 'Curated Templates',
      title: '注目のデザインシステム',
      subtitle:
        'カテゴリ絞り込みやライブプレビューで、デスクトップ/モバイル表示とアクセントカラーをリアルタイムに試せます。',
      categories: {
        all: 'すべて',
        portfolio: 'ポートフォリオ',
        saas: 'SaaS / AI',
        agency: 'エージェンシー',
        editorial: 'エディトリアル',
      },
      previewBtn: 'プレビュー',
      consultBtn: 'このスタイルを選ぶ',
      fpsLabel: 'FPS',
      scoreLabel: 'LH',
      modal: {
        desktop: 'デスクトップ',
        mobile: 'モバイル',
        accentLabel: 'アクセントカラー',
        stackLabel: '技術構成',
        featuresLabel: '主な特徴',
        ctaZalo: 'Zaloで見積もりを相談',
        close: '閉じる',
      },
    },
    features: {
      eyebrow: 'Engineering Craft',
      title: '美しさを支える技術基盤',
      subtitle:
        '第一印象だけでなく、表示速度・アクセシビリティ・運用しやすい構成まで丁寧に設計しています。',
    },
    contact: {
      eyebrow: 'Global Ready · Connect',
      title: 'あなただけのWebサイトを作りませんか？',
      subtitle:
        'Zalo・お電話・メールにてNguyễn Phan Gia Phátへ直接ご相談いただけます。業界に合わせたデモをご提案します。',
      globeHint: 'ドラッグで3D地球儀を回転できます',
      cards: {
        zalo: 'Zaloで相談',
        phone: 'お電話',
        email: 'メール送信',
      },
      form: {
        name: 'お名前',
        namePlaceholder: '例：田中 太郎',
        template: '気になるテンプレート',
        message: 'ご要望・概要',
        messagePlaceholder: '業種や雰囲気、ご希望の公開時期などをご記入ください...',
        sendZalo: 'Zaloで送信',
        sendEmail: 'メールを作成',
      },
    },
    footer: {
      tagline: 'GP DIGITALによる高性能クリエイティブWebショーケース。',
      localTime: 'ホーチミン (GMT+7)',
      backToTop: 'トップへ戻る',
      rights: 'All rights reserved.',
    },
  },
};
