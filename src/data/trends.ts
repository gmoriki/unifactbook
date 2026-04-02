export interface TrendPoint {
  year: number;
  jointCount: number;
  jointAmt: number;
  ventures: number;
  patentApp: number;
  kakenhi: number;
}

export interface AggTrend {
  year: number;
  universities: number;
  totalJointCount: number;
  totalJointAmt: number;
  totalContractCount: number;
  totalVentures: number;
  totalResearchers: number;
}

export const TRENDS: Record<string, TrendPoint[]> = {
  '東京大学': [
    { year: 2023, jointCount: 1945, jointAmt: 150.86, ventures: 441, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 1945, jointAmt: 150.86, ventures: 488, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 2081, jointAmt: 162.59, ventures: 538, patentApp: 1163, kakenhi: 228.81 },
    { year: 2026, jointCount: 5038, jointAmt: 174.05, ventures: 595, patentApp: 1214, kakenhi: 233.42 },
  ],
  '大阪大学': [
    { year: 2023, jointCount: 1308, jointAmt: 87.78, ventures: 182, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 1308, jointAmt: 87.78, ventures: 199, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 1306, jointAmt: 105.16, ventures: 264, patentApp: 917, kakenhi: 110.76 },
    { year: 2026, jointCount: 4094, jointAmt: 108.12, ventures: 306, patentApp: 1036, kakenhi: 111.01 },
  ],
  '京都大学': [
    { year: 2023, jointCount: 1276, jointAmt: 59.5, ventures: 253, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 1276, jointAmt: 59.5, ventures: 271, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 1331, jointAmt: 76.23, ventures: 279, patentApp: 809, kakenhi: 159.06 },
    { year: 2026, jointCount: 3262, jointAmt: 77.71, ventures: 422, patentApp: 921, kakenhi: 160.62 },
  ],
  '東北大学': [
    { year: 2023, jointCount: 1337, jointAmt: 62.09, ventures: 164, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 1337, jointAmt: 62.09, ventures: 186, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 1493, jointAmt: 70.63, ventures: 214, patentApp: 800, kakenhi: 105.33 },
    { year: 2026, jointCount: 4017, jointAmt: 68.65, ventures: 228, patentApp: 852, kakenhi: 99.37 },
  ],
  '名古屋大学': [
    { year: 2023, jointCount: 633, jointAmt: 34.92, ventures: 124, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 633, jointAmt: 34.92, ventures: 143, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 683, jointAmt: 44.29, ventures: 152, patentApp: 481, kakenhi: 86.08 },
    { year: 2026, jointCount: 1793, jointAmt: 43.63, ventures: 159, patentApp: 524, kakenhi: 83.87 },
  ],
  '東京工業大学': [
    { year: 2023, jointCount: 729, jointAmt: 29.86, ventures: 137, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 729, jointAmt: 29.86, ventures: 145, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 729, jointAmt: 40.58, ventures: 162, patentApp: 422, kakenhi: 48.61 },
    { year: 2026, jointCount: 2125, jointAmt: 39.65, ventures: 181, patentApp: 501, kakenhi: 53.02 },
  ],
  '慶應義塾大学': [
    { year: 2023, jointCount: 778, jointAmt: 33.11, ventures: 200, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 778, jointAmt: 33.11, ventures: 263, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 874, jointAmt: 29.55, ventures: 356, patentApp: 288, kakenhi: 35.34 },
    { year: 2026, jointCount: 1055, jointAmt: 29.85, ventures: 439, patentApp: 415, kakenhi: 50.71 },
  ],
  '九州大学': [
    { year: 2023, jointCount: 717, jointAmt: 22.1, ventures: 84, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 717, jointAmt: 22.1, ventures: 89, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 835, jointAmt: 29.59, ventures: 85, patentApp: 376, kakenhi: 72.64 },
    { year: 2026, jointCount: 1864, jointAmt: 29.6, ventures: 87, patentApp: 408, kakenhi: 68.68 },
  ],
  '北海道大学': [
    { year: 2023, jointCount: 661, jointAmt: 20.23, ventures: 68, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 661, jointAmt: 20.23, ventures: 76, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 717, jointAmt: 24.61, ventures: 103, patentApp: 354, kakenhi: 63.23 },
    { year: 2026, jointCount: 1423, jointAmt: 26.54, ventures: 147, patentApp: 356, kakenhi: 65.08 },
  ],
  '早稲田大学': [
    { year: 2023, jointCount: 610, jointAmt: 14.99, ventures: 101, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 610, jointAmt: 14.99, ventures: 132, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 632, jointAmt: 17.69, ventures: 145, patentApp: 161, kakenhi: 28.6 },
    { year: 2026, jointCount: 711, jointAmt: 22.45, ventures: 166, patentApp: 153, kakenhi: 31.23 },
  ],
  '順天堂大学': [
    { year: 2023, jointCount: 228, jointAmt: 20.15, ventures: 12, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 228, jointAmt: 20.15, ventures: 15, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 255, jointAmt: 20.72, ventures: 16, patentApp: 51, kakenhi: 17.26 },
    { year: 2026, jointCount: 153, jointAmt: 22.11, ventures: 24, patentApp: 107, kakenhi: 16.8 },
  ],
  '筑波大学': [
    { year: 2023, jointCount: 546, jointAmt: 18.36, ventures: 156, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 546, jointAmt: 18.36, ventures: 178, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 532, jointAmt: 20.64, ventures: 195, patentApp: 158, kakenhi: 45.93 },
    { year: 2026, jointCount: 880, jointAmt: 20.91, ventures: 272, patentApp: 150, kakenhi: 46.15 },
  ],
  '神戸大学': [
    { year: 2023, jointCount: 661, jointAmt: 13.61, ventures: 39, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 661, jointAmt: 13.61, ventures: 55, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 661, jointAmt: 18.73, ventures: 66, patentApp: 232, kakenhi: 28.59 },
    { year: 2026, jointCount: 737, jointAmt: 18.24, ventures: 139, patentApp: 215, kakenhi: 23.51 },
  ],
  '広島大学': [
    { year: 2023, jointCount: 470, jointAmt: 14.3, ventures: 58, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 470, jointAmt: 14.3, ventures: 63, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 536, jointAmt: 17.4, ventures: 66, patentApp: 184, kakenhi: 30.62 },
    { year: 2026, jointCount: 903, jointAmt: 15.83, ventures: 87, patentApp: 204, kakenhi: 32.13 },
  ],
  '大阪公立大学': [
    { year: 2024, jointCount: 0, jointAmt: 0, ventures: 37, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 429, jointAmt: 12.71, ventures: 40, patentApp: 247, kakenhi: 23.35 },
    { year: 2026, jointCount: 1007, jointAmt: 13.03, ventures: 42, patentApp: 226, kakenhi: 24.11 },
  ],
  '千葉大学': [
    { year: 2023, jointCount: 361, jointAmt: 8.01, ventures: 32, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 361, jointAmt: 8.01, ventures: 50, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 392, jointAmt: 8.73, ventures: 60, patentApp: 141, kakenhi: 27.95 },
    { year: 2026, jointCount: 953, jointAmt: 11.33, ventures: 66, patentApp: 143, kakenhi: 29.31 },
  ],
  '信州大学': [
    { year: 2023, jointCount: 482, jointAmt: 6.64, ventures: 17, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 482, jointAmt: 6.64, ventures: 20, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 492, jointAmt: 8.82, ventures: 19, patentApp: 143, kakenhi: 10.76 },
    { year: 2026, jointCount: 1049, jointAmt: 9.53, ventures: 21, patentApp: 187, kakenhi: 11.1 },
  ],
  '名古屋工業大学': [
    { year: 2023, jointCount: 329, jointAmt: 7.12, ventures: 38, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 329, jointAmt: 7.12, ventures: 40, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 304, jointAmt: 8.05, ventures: 44, patentApp: 108, kakenhi: 7.97 },
    { year: 2026, jointCount: 609, jointAmt: 9.31, ventures: 45, patentApp: 126, kakenhi: 7.49 },
  ],
  '東京農工大学': [
    { year: 2023, jointCount: 332, jointAmt: 8.86, ventures: 24, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 332, jointAmt: 8.86, ventures: 28, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 348, jointAmt: 10.42, ventures: 31, patentApp: 100, kakenhi: 11.09 },
    { year: 2026, jointCount: 640, jointAmt: 9.27, ventures: 33, patentApp: 135, kakenhi: 12.96 },
  ],
  '熊本大学': [
    { year: 2023, jointCount: 346, jointAmt: 6.23, ventures: 16, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 346, jointAmt: 6.23, ventures: 16, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 374, jointAmt: 8.35, ventures: 16, patentApp: 107, kakenhi: 18.72 },
    { year: 2026, jointCount: 520, jointAmt: 8.66, ventures: 19, patentApp: 98, kakenhi: 18.72 },
  ],
  '東京理科大学': [
    { year: 2023, jointCount: 292, jointAmt: 6.21, ventures: 6, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 292, jointAmt: 6.21, ventures: 152, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 291, jointAmt: 8.24, ventures: 191, patentApp: 170, kakenhi: 18.6 },
    { year: 2026, jointCount: 684, jointAmt: 8.39, ventures: 231, patentApp: 210, kakenhi: 17.6 },
  ],
  '金沢大学': [
    { year: 2023, jointCount: 314, jointAmt: 7.2, ventures: 9, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 314, jointAmt: 7.2, ventures: 9, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 331, jointAmt: 8.07, ventures: 9, patentApp: 110, kakenhi: 25.29 },
    { year: 2026, jointCount: 413, jointAmt: 8.09, ventures: 7, patentApp: 117, kakenhi: 23.73 },
  ],
  '岐阜大学': [
    { year: 2023, jointCount: 345, jointAmt: 6.56, ventures: 24, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 345, jointAmt: 6.56, ventures: 32, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 343, jointAmt: 6.21, ventures: 37, patentApp: 84, kakenhi: 8.93 },
    { year: 2026, jointCount: 266, jointAmt: 7.26, ventures: 44, patentApp: 83, kakenhi: 8.96 },
  ],
  '藤田医科大学': [
    { year: 2023, jointCount: 41, jointAmt: 3.42, ventures: 4, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 41, jointAmt: 3.42, ventures: 4, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 83, jointAmt: 4.78, ventures: 5, patentApp: 56, kakenhi: 4.95 },
    { year: 2026, jointCount: 95, jointAmt: 7.02, ventures: 6, patentApp: 62, kakenhi: 5.47 },
  ],
  '東京医科歯科大学': [
    { year: 2023, jointCount: 263, jointAmt: 9.83, ventures: 9, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 263, jointAmt: 9.83, ventures: 19, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 267, jointAmt: 9.57, ventures: 23, patentApp: 147, kakenhi: 19.67 },
    { year: 2026, jointCount: 416, jointAmt: 6.9, ventures: 27, patentApp: 117, kakenhi: 20.64 },
  ],
  '横浜国立大学': [
    { year: 2023, jointCount: 266, jointAmt: 6.02, ventures: 28, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 266, jointAmt: 6.02, ventures: 32, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 256, jointAmt: 6.67, ventures: 34, patentApp: 116, kakenhi: 11.2 },
    { year: 2026, jointCount: 632, jointAmt: 6.51, ventures: 35, patentApp: 111, kakenhi: 9.83 },
  ],
  '長崎大学': [
    { year: 2023, jointCount: 228, jointAmt: 4.77, ventures: 11, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 228, jointAmt: 4.77, ventures: 6, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 230, jointAmt: 6.91, ventures: 7, patentApp: 53, kakenhi: 17.53 },
    { year: 2026, jointCount: 208, jointAmt: 6.4, ventures: 8, patentApp: 53, kakenhi: 11.61 },
  ],
  '山形大学': [
    { year: 2023, jointCount: 271, jointAmt: 6.79, ventures: 10, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 271, jointAmt: 6.79, ventures: 2, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 249, jointAmt: 5.72, ventures: 6, patentApp: 74, kakenhi: 7.54 },
    { year: 2026, jointCount: 378, jointAmt: 6.18, ventures: 7, patentApp: 69, kakenhi: 7.18 },
  ],
  '岡山大学': [
    { year: 2023, jointCount: 331, jointAmt: 5.31, ventures: 32, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 331, jointAmt: 5.31, ventures: 39, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 368, jointAmt: 5.63, ventures: 53, patentApp: 57, kakenhi: 26.73 },
    { year: 2026, jointCount: 489, jointAmt: 5.94, ventures: 60, patentApp: 92, kakenhi: 29.48 },
  ],
  '弘前大学': [
    { year: 2023, jointCount: 125, jointAmt: 5.35, ventures: 5, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 125, jointAmt: 5.35, ventures: 6, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 136, jointAmt: 7.99, ventures: 8, patentApp: 63, kakenhi: 7.19 },
    { year: 2026, jointCount: 280, jointAmt: 5.88, ventures: 11, patentApp: 39, kakenhi: 6.79 },
  ],
  '群馬大学': [
    { year: 2023, jointCount: 257, jointAmt: 4.66, ventures: 9, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 257, jointAmt: 4.66, ventures: 11, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 232, jointAmt: 6.12, ventures: 11, patentApp: 49, kakenhi: 8.5 },
    { year: 2026, jointCount: 537, jointAmt: 5.56, ventures: 11, patentApp: 69, kakenhi: 8.71 },
  ],
  '九州工業大学': [
    { year: 2023, jointCount: 202, jointAmt: 6.01, ventures: 43, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 202, jointAmt: 6.01, ventures: 47, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 197, jointAmt: 4.81, ventures: 47, patentApp: 53, kakenhi: 5.21 },
    { year: 2026, jointCount: 595, jointAmt: 5.52, ventures: 58, patentApp: 60, kakenhi: 5.63 },
  ],
  '新潟大学': [
    { year: 2023, jointCount: 213, jointAmt: 4.9, ventures: 3, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 213, jointAmt: 4.9, ventures: 7, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 226, jointAmt: 5.57, ventures: 9, patentApp: 78, kakenhi: 16.18 },
    { year: 2026, jointCount: 369, jointAmt: 5.4, ventures: 11, patentApp: 70, kakenhi: 23.27 },
  ],
  '徳島大学': [
    { year: 2023, jointCount: 282, jointAmt: 6.21, ventures: 28, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 282, jointAmt: 6.21, ventures: 32, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 279, jointAmt: 6.33, ventures: 32, patentApp: 110, kakenhi: 10.96 },
    { year: 2026, jointCount: 445, jointAmt: 4.81, ventures: 3, patentApp: 109, kakenhi: 10.49 },
  ],
  '静岡大学': [
    { year: 2023, jointCount: 228, jointAmt: 4.25, ventures: 37, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 228, jointAmt: 4.25, ventures: 45, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 255, jointAmt: 5.08, ventures: 51, patentApp: 91, kakenhi: 9.91 },
    { year: 2026, jointCount: 569, jointAmt: 4.79, ventures: 56, patentApp: 91, kakenhi: 10.21 },
  ],
  '鹿児島大学': [
    { year: 2023, jointCount: 223, jointAmt: 2.35, ventures: 27, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 223, jointAmt: 2.35, ventures: 26, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 212, jointAmt: 2.88, ventures: 23, patentApp: 141, kakenhi: 9.55 },
    { year: 2026, jointCount: 427, jointAmt: 4.24, ventures: 26, patentApp: 100, kakenhi: 9.52 },
  ],
  '豊橋技術科学大学': [
    { year: 2023, jointCount: 176, jointAmt: 3.66, ventures: 8, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 176, jointAmt: 3.66, ventures: 10, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 167, jointAmt: 4.1, ventures: 11, patentApp: 31, kakenhi: 3.83 },
    { year: 2026, jointCount: 420, jointAmt: 4.21, ventures: 13, patentApp: 38, kakenhi: 4.43 },
  ],
  '芝浦工業大学': [
    { year: 2023, jointCount: 157, jointAmt: 2.03, ventures: 8, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 157, jointAmt: 2.03, ventures: 14, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 189, jointAmt: 3.08, ventures: 17, patentApp: 31, kakenhi: 2.9 },
    { year: 2026, jointCount: 138, jointAmt: 4.07, ventures: 27, patentApp: 24, kakenhi: 3.14 },
  ],
  '長岡技術科学大学': [
    { year: 2023, jointCount: 190, jointAmt: 3.5, ventures: 18, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 190, jointAmt: 3.5, ventures: 18, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 194, jointAmt: 3.82, ventures: 19, patentApp: 63, kakenhi: 4.15 },
    { year: 2026, jointCount: 403, jointAmt: 3.99, ventures: 23, patentApp: 57, kakenhi: 4.27 },
  ],
  '同志社大学': [
    { year: 2023, jointCount: 111, jointAmt: 2.97, ventures: 10, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 111, jointAmt: 2.97, ventures: 11, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 114, jointAmt: 3.48, ventures: 19, patentApp: 70, kakenhi: 8.4 },
    { year: 2026, jointCount: 320, jointAmt: 3.9, ventures: 16, patentApp: 73, kakenhi: 9.11 },
  ],
  '富山大学': [
    { year: 2023, jointCount: 167, jointAmt: 2.67, ventures: 7, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 167, jointAmt: 2.67, ventures: 7, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 190, jointAmt: 3.25, ventures: 7, patentApp: 73, kakenhi: 9.8 },
    { year: 2026, jointCount: 299, jointAmt: 3.86, ventures: 7, patentApp: 73, kakenhi: 9.66 },
  ],
  '山口大学': [
    { year: 2023, jointCount: 221, jointAmt: 4.24, ventures: 18, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 221, jointAmt: 4.24, ventures: 18, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 213, jointAmt: 3.14, ventures: 19, patentApp: 118, kakenhi: 10.77 },
    { year: 2026, jointCount: 680, jointAmt: 3.85, ventures: 22, patentApp: 122, kakenhi: 9.09 },
  ],
  '横浜市立大学': [
    { year: 2023, jointCount: 82, jointAmt: 2.83, ventures: 3, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 82, jointAmt: 2.83, ventures: 9, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 71, jointAmt: 1.4, ventures: 11, patentApp: 42, kakenhi: 9.05 },
    { year: 2026, jointCount: 267, jointAmt: 3.82, ventures: 14, patentApp: 47, kakenhi: 10.54 },
  ],
  '三重大学': [
    { year: 2023, jointCount: 260, jointAmt: 3.31, ventures: 27, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 260, jointAmt: 3.31, ventures: 27, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 241, jointAmt: 3.62, ventures: 28, patentApp: 68, kakenhi: 7.01 },
    { year: 2026, jointCount: 437, jointAmt: 3.79, ventures: 31, patentApp: 47, kakenhi: 6.79 },
  ],
  '兵庫県立大学': [
    { year: 2023, jointCount: 139, jointAmt: 2.63, ventures: 5, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 139, jointAmt: 2.63, ventures: 6, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 146, jointAmt: 3.55, ventures: 8, patentApp: 27, kakenhi: 6.06 },
    { year: 2026, jointCount: 320, jointAmt: 3.74, ventures: 11, patentApp: 24, kakenhi: 7.91 },
  ],
  '宮崎大学': [
    { year: 2023, jointCount: 167, jointAmt: 2.38, ventures: 10, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 167, jointAmt: 2.38, ventures: 10, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 159, jointAmt: 3.13, ventures: 12, patentApp: 42, kakenhi: 5.72 },
    { year: 2026, jointCount: 245, jointAmt: 3.68, ventures: 12, patentApp: 43, kakenhi: 5.64 },
  ],
  '中央大学': [
    { year: 2023, jointCount: 159, jointAmt: 3.26, ventures: 1, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 159, jointAmt: 3.26, ventures: 2, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 132, jointAmt: 3.46, ventures: 2, patentApp: 34, kakenhi: 5.03 },
    { year: 2026, jointCount: 213, jointAmt: 3.64, ventures: 2, patentApp: 35, kakenhi: 5.32 },
  ],
  '電気通信大学': [
    { year: 2023, jointCount: 165, jointAmt: 3.36, ventures: 32, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 165, jointAmt: 3.36, ventures: 34, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 157, jointAmt: 3.3, ventures: 39, patentApp: 89, kakenhi: 7.74 },
    { year: 2026, jointCount: 406, jointAmt: 3.48, ventures: 45, patentApp: 92, kakenhi: 7.52 },
  ],
  '東海大学': [
    { year: 2023, jointCount: 172, jointAmt: 2.64, ventures: 18, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 172, jointAmt: 2.64, ventures: 18, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 177, jointAmt: 2.96, ventures: 17, patentApp: 44, kakenhi: 6.95 },
    { year: 2026, jointCount: 205, jointAmt: 3.29, ventures: 17, patentApp: 34, kakenhi: 7.13 },
  ],
  '北里大学': [
    { year: 2023, jointCount: 53, jointAmt: 2.7, ventures: 6, patentApp: 0, kakenhi: 0 },
    { year: 2024, jointCount: 53, jointAmt: 2.7, ventures: 6, patentApp: 0, kakenhi: 0 },
    { year: 2025, jointCount: 66, jointAmt: 2.79, ventures: 6, patentApp: 22, kakenhi: 6.55 },
    { year: 2026, jointCount: 373, jointAmt: 3.16, ventures: 7, patentApp: 44, kakenhi: 7.58 },
  ],
};

export const AGG_TRENDS: AggTrend[] = [
  { year: 2023, universities: 777, totalJointCount: 28735, totalJointAmt: 882.3, totalContractCount: 7570, totalVentures: 3379, totalResearchers: 248940 },
  { year: 2024, universities: 781, totalJointCount: 28256, totalJointAmt: 871.9, totalContractCount: 7476, totalVentures: 4111, totalResearchers: 242684 },
  { year: 2025, universities: 785, totalJointCount: 30272, totalJointAmt: 1017.2, totalContractCount: 7848, totalVentures: 4784, totalResearchers: 243390 },
  { year: 2026, universities: 789, totalJointCount: 59104, totalJointAmt: 1053.4, totalContractCount: 7968, totalVentures: 5662, totalResearchers: 244801 },
];