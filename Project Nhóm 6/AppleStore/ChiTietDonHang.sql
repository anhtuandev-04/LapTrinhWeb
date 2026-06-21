CREATE TABLE [dbo].[ChiTietDonHang]
(
    [MaDetailDonHang] INT NOT NULL PRIMARY KEY,
    [MaDonHang] INT NOT NULL,
    [MaSanPham] INT NOT NULL,
    [SoLuong] INT NOT NULL,
    [DonGia] DECIMAL(18, 2) NOT NULL
)
