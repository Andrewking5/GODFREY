// 官網真實圖片（已下載至 public/images/）
// 不足的部分用 Unsplash 工業攝影補充

export const BRANDS = [
  {
    id: 'rollmac',
    name: 'ROLLMAC',
    category: 'Rolling Machinery',
    categoryZh: '輥壓機械設備',
    origin: '歐洲',
    // 官網真實照片
    img: '/images/hero.jpg',
    desc: '代理 Rollmac 機械，專業輥壓成型設備，廣泛應用於合成皮革製程中的壓延、輥壓加工，品質穩定、效率卓越。',
    descEn: 'Representing ROLLMAC machinery — professional roll-forming equipment widely used in synthetic leather processing. Stable quality, excellent efficiency.',
    products: [
      {
        id: 'roll-1',
        name: 'Rollmac 輥壓機械',
        nameEn: 'ROLLMAC Roll Forming Machine',
        // 官網真實照片
        img: '/images/hero.jpg',
        desc: '代理進口 Rollmac 輥壓機械，適用於合成皮革、布料基材的壓延加工，精度高、耗能低。',
        descEn: 'Imported ROLLMAC roll forming machinery for synthetic leather and fabric substrate processing.',
      },
      {
        id: 'roll-2',
        name: '發泡機器設備',
        nameEn: 'Foam Machinery Equipment',
        img: 'https://images.unsplash.com/photo-1596401057633-54a8c9b48b97?w=600&q=80',
        desc: '代理進口發泡機器設備，用於合成皮革發泡層製程，生產效率高，廣泛應用於皮革製品製造。',
        descEn: 'Imported foam machinery for synthetic leather foam layer processing.',
      },
    ],
  },
  {
    id: 'ungricht',
    name: 'UNGRICHT',
    category: 'Embossing Systems',
    categoryZh: '壓花輪 / 壓花板',
    origin: '德國',
    // 官網真實照片
    img: '/images/profile2.jpg',
    desc: '代理 UNGRICHT 各式壓花輪、壓花板，德國精密製造，用於合成皮革表面紋路壓印，紋路清晰、耐用持久。',
    descEn: 'Representing UNGRICHT embossing rolls and plates — German precision manufacturing for synthetic leather surface texturing.',
    products: [
      {
        id: 'ung-1',
        name: '壓花輪系列',
        nameEn: 'Embossing Roll Series',
        // 官網真實照片
        img: '/images/profile2.jpg',
        desc: '各式壓花輪，德國精密加工，紋路細緻清晰，適用於多種合成皮革及紡織品表面壓印處理。',
        descEn: 'Various embossing rolls with precise German manufacturing for detailed surface texturing on synthetic leather.',
      },
      {
        id: 'ung-2',
        name: '壓花板系列',
        nameEn: 'Embossing Plate Series',
        img: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?w=600&q=80',
        desc: '各式規格壓花板，可依客戶需求客製化紋路設計，適用平版壓花機台，操作便利。',
        descEn: 'Customizable embossing plates for flat-bed embossing machines.',
      },
    ],
  },
  {
    id: 'ancaplast',
    name: 'ANCAPLAST',
    category: 'Plastic Machinery',
    categoryZh: '合成皮革機械設備',
    origin: '義大利',
    img: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&q=80',
    desc: '代理合成皮革機械設備，義大利頂尖製造，提供完整合成皮革生產線機械，從原料加工到成品的全套解決方案。',
    descEn: 'Synthetic leather machinery — Italian manufacturing excellence providing complete production line solutions.',
    products: [
      {
        id: 'anc-1',
        name: '合成皮革生產機械',
        nameEn: 'Synthetic Leather Production Machine',
        img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80',
        desc: '合成皮革生產設備，涵蓋乾式、濕式製程機台，高精度控制，適合大量穩定生產。',
        descEn: 'Synthetic leather production equipment for dry and wet process, high-precision control.',
      },
      {
        id: 'anc-2',
        name: '塗布機械設備',
        nameEn: 'Coating Machinery',
        img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80',
        desc: '精密塗布機械，用於合成皮革表面塗料均勻塗佈，確保成品表面品質一致。',
        descEn: 'Precision coating machinery for uniform surface coating of synthetic leather.',
      },
    ],
  },
  {
    id: 'materials',
    name: '原料配件',
    category: 'Raw Materials & Accessories',
    categoryZh: '合成皮革原料與配件',
    origin: '台灣／進口',
    // 官網真實照片：合成皮革鞋類成品
    img: '/images/profile3.jpg',
    desc: '提供合成皮革製程所需化工原料、離形紙、轉寫膜、接合膠帶等配件，支援台灣合成皮革產業完整需求。',
    descEn: 'Complete supply of synthetic leather raw materials and accessories — release paper, transfer film, adhesive tape, and chemical raw materials.',
    products: [
      {
        id: 'mat-1',
        name: '合成皮革化工原料',
        nameEn: 'Synthetic Leather Chemical Raw Materials',
        img: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=80',
        desc: '提供合成皮革生產所需各式化工原料，品質穩定，支援台灣合成皮革製造業的生產需求。',
        descEn: 'Chemical raw materials for synthetic leather production — stable quality for Taiwan\'s leather industry.',
      },
      {
        id: 'mat-2',
        name: '合成皮革用離形紙',
        nameEn: 'Release Paper for Synthetic Leather',
        img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80',
        desc: '各式規格離形紙，適用於合成皮革乾式製程，紋路清晰、剝離性佳，支援多種皮革製程需求。',
        descEn: 'Release paper for synthetic leather dry process — clear texture, excellent release properties.',
      },
      {
        id: 'mat-3',
        name: '轉寫膜',
        nameEn: 'Transfer Film',
        // 官網真實照片
        img: '/images/profile4.jpg',
        desc: '各式轉寫膜，用於合成皮革、紡織品表面轉印花紋及特殊效果處理，效果細膩、持久耐用。',
        descEn: 'Transfer films for synthetic leather and textile surface pattern transfer.',
      },
      {
        id: 'mat-4',
        name: '離形紙接合膠帶',
        nameEn: 'Release Paper Splicing Tape',
        img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
        desc: '專業離形紙接合膠帶，確保離形紙連續生產時接合平整，避免換紙斷線，提升生產效率。',
        descEn: 'Splicing tape for continuous release paper production — ensures smooth joins.',
      },
    ],
  },
]

export const STATS = [
  { value: 35, suffix: '+', label: 'Years Experience', labelZh: '年豐富經驗' },
  { value: 4,  suffix: '',  label: 'Product Lines',    labelZh: '主要產品線' },
  { value: 10, suffix: '+', label: 'Product Types',    labelZh: '產品類別' },
  { value: 100, suffix: '%', label: 'Professional Service', labelZh: '專業服務' },
]

export const SERVICES = [
  {
    no: '01',
    title: '產品代理進口',
    titleEn: 'Import & Distribution',
    desc: '直接與歐洲原廠合作，提供 ROLLMAC 機械、UNGRICHT 壓花輪等設備的台灣代理與進口服務，確保正品品質。',
    icon: 'Package',
  },
  {
    no: '02',
    title: '技術諮詢選型',
    titleEn: 'Technical Consulting',
    desc: '資深工程師評估客戶合成皮革生產需求，提供最適合的設備與原料選型建議，確保製程效益最大化。',
    icon: 'Settings',
  },
  {
    no: '03',
    title: '售後維修支援',
    titleEn: 'After-Sales Support',
    desc: '提供機械設備安裝調試、定期保養及故障維修服務，備有常用零件庫存，快速響應降低停機損失。',
    icon: 'Wrench',
  },
]

export const TIMELINE = [
  { year: '1989', title: '公司創立', desc: '鳳儀斯坦德貿易有限公司於台北正式成立，專注合成皮革相關設備與原料代理業務。' },
  { year: '1995', title: '代理 ROLLMAC 機械', desc: '取得 ROLLMAC 台灣獨家代理資格，開始引進歐洲頂尖輥壓機械設備。' },
  { year: '2000', title: '擴展 UNGRICHT 合作', desc: '成為 UNGRICHT 壓花輪、壓花板台灣代理商，服務台灣合成皮革壓花製程。' },
  { year: '2008', title: '化工原料與配件業務', desc: '拓展離形紙、轉寫膜、化工原料等合成皮革配件供應業務，形成完整產品線。' },
  { year: '2015', title: '全方位整合服務', desc: '整合機械、原料、配件一站式服務，成為台灣合成皮革產業最完整的設備供應商之一。' },
  { year: '2024', title: '35 周年里程碑', desc: '創立35周年，持續引進歐洲最新技術與產品，深耕台灣合成皮革產業。' },
]
