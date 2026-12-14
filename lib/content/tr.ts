import type { DeepPartial, SiteContent } from "./index";

const tr: DeepPartial<SiteContent> = {
  meta: {
    title: "Emirhan Naneli | Full-Stack Geliştirici",
    description:
      "Kotlin & Spring Boot ile ölçeklenebilir mikroservis backend'leri kuran; üzerine Next.js, React ve React Native ile web ve mobil ürünleri geliştiren full-stack geliştirici.",
  },
  nav: { about: "Hakkımda", skills: "Yetenekler", projects: "Projeler", experience: "Deneyim", contact: "İletişim" },
  hero: {
    kicker: "Türkiye · Full-Stack Geliştirici",
    headline: { top: "Full-Stack", bottom: "Geliştirici" },
    tagline:
      "Kotlin & Spring Boot ile ölçeklenebilir mikroservisler ve güvenli, yüksek performanslı API'ler tasarlar; üzerine Next.js, React ve React Native ile web ve mobil ürünleri geliştiririm.",
    ctaPrimary: "İletişime geç",
    ctaSecondary: "CV indir",
  },
  about: {
    heading: "Hakkımda",
    body: "4+ yıldır ölçeklenebilir mikroservis backend'leri, REST & GraphQL API'leri ve güvenli, yüksek performanslı sistemler ile bunların üzerinde çalışan Next.js, React ve React Native ürünlerini geliştiren bir full-stack geliştiriciyim. Şu anda Moskova merkezli bir iş yönetim platformu olan Turdex'i Türkiye'den uzaktan geliştiriyorum.",
  },
  statLabels: { years: "Yıllık tecrübe", projects: "Öne çıkan proje", tech: "Teknoloji" },
  skills: {
    heading: "Yetenekler & Araçlar",
    sub: "Uçtan uca güvenilir ürünler tasarlamak, yayınlamak ve işletmek için kullandığım teknolojiler.",
    groupTitles: {
      languages: "Diller & Framework'ler",
      apis: "API & Mimari",
      data: "Veri & Mesajlaşma",
      frontend: "Frontend, Mobil & Masaüstü",
      devops: "DevOps & Araçlar",
    },
  },
  projects: {
    heading: "Seçili Projeler",
    sub: "Açık kaynak kütüphaneler, SDK'lar ve araçlar. Çoğu üretimde kullanılıyor.",
    viewLabel: "GitHub'da gör",
    descriptions: {
      "service-utils": "Spring Boot geliştirmesini hızlandıran; hazır yardımcılar, temel soyutlamalar ve ekosistem araçları sunan kapsamlı bir Kotlin kütüphanesi.",
      "coding-principles": "Claude Code, Codex ve Antigravity için, üretilen kodu okunabilir, sade ve modüler tasarıma yönlendiren bir agent skill. Tasarım desenlerini yalnızca kod gerçekten gerektirdiğinde kullandırır.",
      "havit-console": "Havit oyuncu çevre birimleri için hafif, açık kaynak bir kontrol merkezi. Ağır ve kapalı üretici yazılımının yerini tek, küçük bir Tauri uygulaması alıyor; protokoller clean-room tersine mühendislikle çözüldü.",
      "open-trcc": "Linux, Windows ve macOS'ta Thermalright Digital ARGB ve Vision soğutucular için açık kaynak bir kontrol merkezi. USB HID üzerinden canlı CPU/GPU telemetrisi ve aydınlatma kontrolü sunar.",
      "paytr-java-sdk": "PayTR ödeme ağ geçidiyle sorunsuz entegrasyon için factory sınıfı içeren Kotlin/Java SDK'sı: ödeme talepleri, callback doğrulama ve iadeler; tamamen yapılandırılabilir.",
      "simple-backup": "Modern, kendi sunucunuzda barındırılan veritabanı yedekleme yöneticisi: otomatik zamanlama, REST API, webhook ve MySQL, PostgreSQL, MongoDB için Docker desteği.",
      "keycloak-shadcn": "Keycloakify v11, React 18 ve shadcn/ui ile geliştirilen modern bir Keycloak tema başlangıcı. 21+ özelleştirilmiş sayfa, çoklu dil desteği ve Tailwind stili içerir.",
    },
  },
  experience: {
    heading: "Deneyim",
    items: {
      turdex: { tag: "İş", period: "2025 – Günümüz", role: "Full-Stack Geliştirici", org: "Turdex · Moskova (Uzaktan)", desc: "Stok, İK, finans, iş emri ve doküman yönetimini kapsayan tam yığın iş yönetim platformu Turdex'te Türkiye'den uzaktan çalışıyorum. Kotlin & Spring Boot 4 ile PostgreSQL ve Elasticsearch üzerinde REST ve GraphQL API'ler; Next.js 16 / React 19 ile web uygulamaları (yönetim paneli + müşteri portalı); React Native (Expo) ile mobil saha uygulaması; ve otomatik doküman çıkarımı için Python yapay zekâ ajanları (LangChain) geliştiriyorum." },
      opensource: { tag: "Açık Kaynak", period: "2024 – 2025", role: "Açık Kaynak & Bağımsız Geliştirme", org: "Bağımsız", desc: "Yeniden kullanılabilir Spring Boot kütüphaneleri, ödeme SDK'ları ve geliştirici araçları geliştiriyorum. Birçoğu paket olarak yayınlandı ve üretimde kullanılıyor." },
      saganetwork: { tag: "İş", period: "2022 – 2024", role: "Backend Geliştirici", org: "Saganetwork Telekomünikasyon A.Ş · Balıkesir", desc: "Java ve Kotlin ile Spring Boot üzerinde ERP, CRM, sosyal medya ve pazarlama platformları geliştirdim. REST, GraphQL & WebSocket API'leri, JPA (PostgreSQL/MySQL) ve NoSQL (MongoDB/Redis) ile mikroservis mimarileri tasarladım; Spring Cloud Gateway, OAuth2, OpenFeign, Kafka & RabbitMQ entegre ettim; Docker + Vault ile konteynerize ettim; Docker Swarm & Eureka ile yük dengeledim ve Grafana ile izledim." },
      education: { tag: "Eğitim", period: "2023 – Günümüz", role: "Bilgisayar Programcılığı (Ön Lisans)", org: "Bandırma Onyedi Eylül Üniversitesi · Gönen MYO", desc: "Yazılım geliştirme temelleri, algoritmalar ve veritabanı sistemleri üzerine eğitim." },
    },
  },
  contact: {
    kicker: "İletişim",
    heading: "Birlikte sağlam bir şey yapalım.",
    sub: "Backend ve full-stack fırsatlara, freelance işlere ve açık kaynak iş birliklerine açığım. İstediğiniz zaman ulaşın.",
  },
  footer: { note: "Özenle tasarlandı & geliştirildi" },
  glossary: { Microservices: "Mikroservis", "Unit Testing": "Birim Testi", Library: "Kütüphane", Payments: "Ödeme", "AI Agents": "AI Ajanları", "Clean Code": "Temiz Kod", Hardware: "Donanım" },
};

export default tr;
