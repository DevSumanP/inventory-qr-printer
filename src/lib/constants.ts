export type PaperTemplate = {
  id: string;
  name: string;
  info: string;
  brand: string;
  cols: number;
  rows: number;
  labelW: number;
  labelH: number;
  pageW: number;
  pageH: number;
  padT: number;
  padL: number;
  gapX: number;
  gapY: number;
};

export const LABEL_SHEETS: PaperTemplate[] = [
  { id: 'a4_4x11', name: 'Formtec 3107', info: '4 × 11  ·  48.5 × 25.4 mm', brand: 'Formtec / OL-007HW', cols: 4, rows: 11, labelW: 48.5, labelH: 25.4, pageW: 210, pageH: 297, padT: 13.5, padL: 6.7, gapX: 0, gapY: 0 },
  { id: 'a4_3x8', name: 'Formtec 3108', info: '3 × 8   ·  63.5 × 33.9 mm', brand: 'Formtec / OL-008', cols: 3, rows: 8, labelW: 63.5, labelH: 33.9, pageW: 210, pageH: 297, padT: 21.2, padL: 7.5, gapX: 2.5, gapY: 0 },
  { id: 'a4_2x5', name: 'Avery L7160', info: '3 × 7   ·  63.5 × 38.1 mm', brand: 'Avery L7160', cols: 3, rows: 7, labelW: 63.5, labelH: 38.1, pageW: 210, pageH: 297, padT: 15.1, padL: 7.2, gapX: 2.5, gapY: 0 },
  { id: 'a4_2x7', name: 'Formtec 3105', info: '2 × 7   ·  99.1 × 38.1 mm', brand: 'Formtec / OL-005', cols: 2, rows: 7, labelW: 99.1, labelH: 38.1, pageW: 210, pageH: 297, padT: 15.1, padL: 4.7, gapX: 2.5, gapY: 0 },
  { id: 'a4_2x4', name: 'Formtec 3115', info: '2 × 4   ·  99.1 × 67.7 mm', brand: 'Formtec / OL-015', cols: 2, rows: 4, labelW: 99.1, labelH: 67.7, pageW: 210, pageH: 297, padT: 13.5, padL: 4.7, gapX: 2.5, gapY: 0 },
  { id: 'a4_1x4', name: 'Formtec 3116', info: '1 × 4   ·  210 × 67.7 mm', brand: 'Formtec / OL-016', cols: 1, rows: 4, labelW: 210, labelH: 67.7, pageW: 210, pageH: 297, padT: 13.5, padL: 0, gapX: 0, gapY: 0 },
  { id: 'a4_1x1', name: 'Formtec 3143', info: '2 × 8   ·  99.1 × 33.9 mm', brand: 'Formtec / OL-043', cols: 2, rows: 8, labelW: 99.1, labelH: 33.9, pageW: 210, pageH: 297, padT: 13.5, padL: 5.6, gapX: 2.5, gapY: 0 },
];

export const THERMAL_LABELS: PaperTemplate[] = [
  { id: 'th_62x29', name: '62 × 29 mm', info: 'Small label', brand: 'Brother / QL series', cols: 1, rows: 1, labelW: 62, labelH: 29, pageW: 62, pageH: 29, padT: 0, padL: 0, gapX: 0, gapY: 0 },
  { id: 'th_62x100', name: '62 × 100 mm', info: 'Standard label', brand: 'Brother / QL series', cols: 1, rows: 1, labelW: 62, labelH: 100, pageW: 62, pageH: 100, padT: 0, padL: 0, gapX: 0, gapY: 0 },
  { id: 'th_38x90', name: '38 × 90 mm', info: 'Slim label', brand: 'Brother / QL series', cols: 1, rows: 1, labelW: 38, labelH: 90, pageW: 38, pageH: 90, padT: 0, padL: 0, gapX: 0, gapY: 0 },
  { id: 'th_57x32', name: '57 × 32 mm', info: 'Retail label', brand: 'Zebra / Dymo', cols: 1, rows: 1, labelW: 57, labelH: 32, pageW: 57, pageH: 32, padT: 0, padL: 0, gapX: 0, gapY: 0 },
];

export type DesignTemplate = {
  id: string;
  name: string;
  meta: string;
  fields: ('title' | 'barcode' | 'price' | 'sku' | 'qr')[];
  barcodeType: 'code128' | 'qr' | null;
  titleSize: number;
  titleBold: boolean;
  titleLines: number;
  skuSize: number;
  showSku: boolean;
  showPrice: boolean;
};

export const DESIGNS: DesignTemplate[] = [
  {
    id: 'barcode_basic',
    name: 'Barcode',
    meta: 'Name · Barcode',
    fields: ['title', 'barcode'],
    barcodeType: 'code128',
    titleSize: 9,
    titleBold: true,
    titleLines: 1,
    skuSize: 7,
    showSku: true,
    showPrice: false,
  },
  {
    id: 'barcode_full',
    name: 'Barcode + Name + Price',
    meta: 'Name · Price · Barcode',
    fields: ['title', 'price', 'barcode'],
    barcodeType: 'code128',
    titleSize: 8,
    titleBold: true,
    titleLines: 2,
    showPrice: true,
    skuSize: 7,
    showSku: true,
  },
  {
    id: 'qr_only',
    name: 'QR Code',
    meta: 'QR Code · Name',
    fields: ['title', 'qr'],
    barcodeType: 'qr',
    titleSize: 8,
    titleBold: false,
    titleLines: 2,
    showPrice: false,
    showSku: false,
    skuSize: 7,
  },
  {
    id: 'barcode_sku',
    name: 'Barcode + SKU',
    meta: 'Barcode · SKU',
    fields: ['barcode', 'sku'],
    barcodeType: 'code128',
    titleSize: 9,
    titleBold: true,
    titleLines: 1,
    showPrice: false,
    showSku: true,
    skuSize: 7,
  },
  {
    id: 'text_only',
    name: 'Text Only',
    meta: 'Name · SKU · Price',
    fields: ['title', 'sku', 'price'],
    barcodeType: null,
    titleSize: 9,
    titleBold: true,
    titleLines: 2,
    showPrice: true,
    showSku: true,
    skuSize: 8,
  }
];

export const MOCK_DATA = [
  { name: 'belif Aqua Bomb Jelly Cleanser', sku: 'Face Wash', barcode: '2024948832248', price: '', qty: 1 },
  { name: 'belif Cleansing Gel Oil Enriched', sku: 'Face Wash', barcode: '2083262263985', price: '', qty: 1 },
  { name: 'belif Cleansing Herb Water', sku: 'Face Wash', barcode: '2077734412360', price: '', qty: 1 },
  { name: 'belif Peat Miracle Revital Cream', sku: 'Skin Care', barcode: '2074613808665', price: '', qty: 1 },
  { name: 'belif Pore Cleaner Moisturizer', sku: 'Skin Care', barcode: '2005938600559', price: '', qty: 1 },
  { name: 'belif Witch Hazel Herbal Extract Toner', sku: 'Skin Care', barcode: '2087888529524', price: '', qty: 1 },
  { name: 'Charlotte Tilbury Airbrush Flawless Finish Setting ...', sku: 'Makeup', barcode: '2008924313693', price: '', qty: 1 },
  { name: 'Charlotte Tilbury Airbrush Flawless Longwear ...', sku: 'Makeup', barcode: '2083758765573', price: '', qty: 1 },
  { name: 'Charlotte Tilbury Eyeliner - Pillow Talk Collection', sku: 'Makeup', barcode: '2048803564303', price: '', qty: 1 },
  { name: 'Charlotte Tilbury Instant Eyeshadow Palette - Pillo...', sku: 'Makeup', barcode: '2073251104139', price: '', qty: 1 },
];
