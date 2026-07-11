export interface CoopBase {
  coop_no: string;
  name: string;
  address: string;
  contact: string;
  email: string;
  lat?: number; // needed for map view
  lng?: number; // needed for map view
}

export interface UserBase {
  user_no: string;
  coop_no: string;
  status: string; // "1" = Active, "2" = Non Active
  name: string;
  contact: string;
  email: string;
  password?: string;
}

export interface CommBase {
  comm_id: string;
  comm_name: string;
  coop_no: string;
  comm_cate: string;
  comm_qty: number;
  comm_unit: string;
  comm_price: number;
  updt_at: string;
}

export interface ReqBase {
  req_id: string;
  from_coop: string;
  to_coop: string;
  comm_id: string;
  quantity: number;
  reason: string;
  status: "NEW" | "APPROVED" | "REJECTED" | "SHIPPING" | "COMPLETED";
  qr_code?: string;
  approved_at?: string;
  rejected_at?: string;
  created_at: string;
  updated_at: string;
}

export interface ShipBase {
  ship_id: string;
  req_id: string;
  qr_code: string;
  status: "SHIPPED" | "DELIVERED";
  shipped_at?: string;
  shipped_user_no?: string;
  received_at?: string;
  received_user_no?: string;
  created_at: string;
  updated_at: string;
}

export interface StockTrx {
  trx_id: string;
  coop_no: string;
  comm_id: string;
  req_id?: string;
  trx_type: "IN" | "OUT";
  quantity: number;
  created_at?: string;
}

export interface NotifBase {
  notif_id: string;
  coop_no: string;
  title: string;
  message: string;
  reference_type: "Request" | "Shipment";
  reference_id: string;
  is_read?: boolean;
  created_at?: string;
}

// Initial Data Mockups
export const initialCoops: CoopBase[] = [
  {
    coop_no: "COP-001",
    name: "Koperasi Merah Putih Jakarta Pusat",
    address: "Jl. Medan Merdeka Barat No. 1, Gambir, Jakarta Pusat",
    contact: "081234567890",
    email: "koperasi.jakpus@desahub.id",
    lat: -6.17510000,
    lng: 106.82720000
  },
  {
    coop_no: "COP-002",
    name: "Koperasi Sejahtera Jakarta Selatan",
    address: "Jl. Jendral Sudirman Kav. 21, Kebayoran Baru, Jakarta Selatan",
    contact: "081234567891",
    email: "koperasi.jaksel@desahub.id",
    lat: -6.20880000,
    lng: 106.84560000
  },
  {
    coop_no: "COP-003",
    name: "Koperasi Produsen Bandung Juara",
    address: "Jl. Asia Afrika No. 65, Sumur Bandung, Kota Bandung",
    contact: "081234567892",
    email: "koperasi.bandung@desahub.id",
    lat: -6.91750000,
    lng: 107.61910000
  },
  {
    coop_no: "COP-004",
    name: "Koperasi Tani Semarang Makmur",
    address: "Jl. Pemuda No. 142, Sekayu, Semarang Tengah, Kota Semarang",
    contact: "081234567893",
    email: "koperasi.semarang@desahub.id",
    lat: -6.99320000,
    lng: 110.42030000
  },
  {
    coop_no: "COP-005",
    name: "Koperasi Nelayan Surabaya Tangguh",
    address: "Jl. Tunjungan No. 88, Genteng, Kota Surabaya",
    contact: "081234567894",
    email: "koperasi.surabaya@desahub.id",
    lat: -7.25750000,
    lng: 112.75210000
  }
];

export const initialUsers: UserBase[] = [
  {
    user_no: "USR-001",
    coop_no: "COP-001",
    status: "1",
    name: "Admin Jakpus",
    contact: "081234567890",
    email: "koperasi.jakpus@desahub.id",
    password: "password123"
  },
  {
    user_no: "USR-002",
    coop_no: "COP-002",
    status: "1",
    name: "Admin Jaksel",
    contact: "081234567891",
    email: "koperasi.jaksel@desahub.id",
    password: "password123"
  },
  {
    user_no: "USR-003",
    coop_no: "COP-003",
    status: "1",
    name: "Admin Bandung",
    contact: "081234567892",
    email: "koperasi.bandung@desahub.id",
    password: "password123"
  },
  {
    user_no: "USR-004",
    coop_no: "COP-004",
    status: "1",
    name: "Admin Semarang",
    contact: "081234567893",
    email: "koperasi.semarang@desahub.id",
    password: "password123"
  },
  {
    user_no: "USR-005",
    coop_no: "COP-005",
    status: "1",
    name: "Admin Surabaya",
    contact: "081234567894",
    email: "koperasi.surabaya@desahub.id",
    password: "password123"
  }
];

export const initialCommodities: CommBase[] = [
  {
    comm_id: "COM-001",
    comm_name: "Kopi Arabika",
    coop_no: "COP-001",
    comm_cate: "Perkebunan",
    comm_qty: 500,
    comm_unit: "kg",
    comm_price: 65000,
    updt_at: "2026-07-09T08:00:00Z"
  },
  {
    comm_id: "COM-002",
    comm_name: "Gula Aren",
    coop_no: "COP-001",
    comm_cate: "Hasil Olahan",
    comm_qty: 150,
    comm_unit: "kg",
    comm_price: 35000,
    updt_at: "2026-07-09T08:00:00Z"
  },
  {
    comm_id: "COM-003",
    comm_name: "Beras Ketan",
    coop_no: "COP-002",
    comm_cate: "Pangan",
    comm_qty: 1000,
    comm_unit: "kg",
    comm_price: 18000,
    updt_at: "2026-07-09T09:30:00Z"
  },
  {
    comm_id: "COM-004",
    comm_name: "Jagung Pipil",
    coop_no: "COP-002",
    comm_cate: "Pangan",
    comm_qty: 400,
    comm_unit: "kg",
    comm_price: 8000,
    updt_at: "2026-07-09T09:30:00Z"
  },
  {
    comm_id: "COM-005",
    comm_name: "Jahe Merah",
    coop_no: "COP-003",
    comm_cate: "Rempah",
    comm_qty: 300,
    comm_unit: "kg",
    comm_price: 45000,
    updt_at: "2026-07-09T10:15:00Z"
  }
];

export const initialRequests: ReqBase[] = [
  {
    req_id: "REQ-202607-0001",
    from_coop: "COP-001",
    to_coop: "COP-002",
    comm_id: "COM-003",
    quantity: 200,
    reason: "Kekurangan stok beras ketan untuk kebutuhan pasar desa A",
    status: "COMPLETED",
    qr_code: "QR-202607-0001",
    created_at: "2026-07-08T06:00:00Z",
    approved_at: "2026-07-08T07:00:00Z",
    updated_at: "2026-07-08T14:00:00Z"
  },
  {
    req_id: "REQ-202607-0002",
    from_coop: "COP-003",
    to_coop: "COP-001",
    comm_id: "COM-001",
    quantity: 50,
    reason: "Permintaan kopi Arabika untuk kedai binaan Koperasi Harapan Jaya",
    status: "SHIPPING",
    qr_code: "QR-202607-0002",
    created_at: "2026-07-09T02:00:00Z",
    approved_at: "2026-07-09T02:30:00Z",
    updated_at: "2026-07-09T09:30:00Z"
  }
];

export const initialShipments: ShipBase[] = [
  {
    ship_id: "TRK-202607-0001",
    req_id: "REQ-202607-0001",
    qr_code: "QR-202607-0001",
    status: "DELIVERED",
    shipped_at: "2026-07-08T08:00:00Z",
    shipped_user_no: "USR-002",
    received_at: "2026-07-08T14:00:00Z",
    received_user_no: "USR-001",
    created_at: "2026-07-08T07:00:00Z",
    updated_at: "2026-07-08T14:00:00Z"
  },
  {
    ship_id: "TRK-202607-0002",
    req_id: "REQ-202607-0002",
    qr_code: "QR-202607-0002",
    status: "SHIPPED",
    shipped_at: "2026-07-09T04:00:00Z",
    shipped_user_no: "USR-001",
    created_at: "2026-07-09T02:30:00Z",
    updated_at: "2026-07-09T09:30:00Z"
  }
];

export const initialStockTrx: StockTrx[] = [
  {
    trx_id: "TRX-202607-0001",
    coop_no: "COP-002",
    comm_id: "COM-003",
    req_id: "REQ-202607-0001",
    trx_type: "OUT",
    quantity: 200,
    created_at: "2026-07-08T08:00:00Z"
  },
  {
    trx_id: "TRX-202607-0002",
    coop_no: "COP-001",
    comm_id: "COM-003",
    req_id: "REQ-202607-0001",
    trx_type: "IN",
    quantity: 200,
    created_at: "2026-07-08T14:00:00Z"
  }
];

export const initialNotifications: NotifBase[] = [
  {
    notif_id: "NTF-0001",
    coop_no: "COP-002",
    title: "Permintaan Produk Baru",
    message: "Koperasi Tani Makmur mengajukan permintaan untuk Beras Ketan sebanyak 200 kg.",
    reference_type: "Request",
    reference_id: "REQ-202607-0001",
    is_read: true,
    created_at: "2026-07-08T06:00:00Z"
  },
  {
    notif_id: "NTF-0002",
    coop_no: "COP-001",
    title: "Permintaan Produk Disetujui",
    message: "Permintaan Beras Ketan sebanyak 200 kg telah disetujui oleh Koperasi Sumber Rejeki.",
    reference_type: "Request",
    reference_id: "REQ-202607-0001",
    is_read: true,
    created_at: "2026-07-08T07:00:00Z"
  },
  {
    notif_id: "NTF-0003",
    coop_no: "COP-001",
    title: "Permintaan Produk Baru",
    message: "Koperasi Harapan Jaya mengajukan permintaan untuk Kopi Arabika sebanyak 50 kg.",
    reference_type: "Request",
    reference_id: "REQ-202607-0002",
    is_read: false,
    created_at: "2026-07-09T02:00:00Z"
  }
];

// Forecasting chart data (remains structured for Recharts visualization)
export const forecastData = [
  { month: "Jan", currentStock: 400, predictedStock: 420, currentPrice: 50000, predictedPrice: 51000 },
  { month: "Feb", currentStock: 300, predictedStock: 380, currentPrice: 52000, predictedPrice: 53000 },
  { month: "Mar", currentStock: 200, predictedStock: 310, currentPrice: 55000, predictedPrice: 57000 },
  { month: "Apr", currentStock: 278, predictedStock: 290, currentPrice: 53000, predictedPrice: 56000 },
  { month: "May", currentStock: 189, predictedStock: 250, currentPrice: 58000, predictedPrice: 60000 },
  { month: "Jun", currentStock: 239, predictedStock: 270, currentPrice: 56000, predictedPrice: 59000 },
  { month: "Jul", currentStock: 349, predictedStock: 330, currentPrice: 51000, predictedPrice: 54000 },
];
