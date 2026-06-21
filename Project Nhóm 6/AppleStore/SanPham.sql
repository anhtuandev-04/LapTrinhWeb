CREATE TABLE [dbo].[SanPham]
(
    [MaSanPham] INT NOT NULL PRIMARY KEY,                -- Khóa chính
    [TenSanPham] NVARCHAR(100),                   -- Tên sản phẩm
    [Loai] NVARCHAR(50),                          -- Loại sản phẩm
    [Hinh] NVARCHAR(255),                         -- Hình ảnh
    [GiaTien] DECIMAL(18,2),                      -- Giá tiền
    [SoSao] INT,                                  -- Số sao
    [DanhGia] INT,                                -- Đánh giá
    [KhuyenMai] NVARCHAR(255),                    -- Khuyến mãi
    [GiaTriKhuyenMai] DECIMAL(18,2),              -- Giá trị khuyến mãi
    [ManHinh] NVARCHAR(100),                      -- Màn hình
    [HeDieuHanh] NVARCHAR(100),                   -- Hệ điều hành
    [CameraSau] NVARCHAR(100),                    -- Camera sau
    [CameraTruoc] NVARCHAR(100),                  -- Camera trước
    [CPU] NVARCHAR(100),                          -- CPU
    [RAM] NVARCHAR(50),                           -- RAM
    [BoNhoTrong] NVARCHAR(50),                    -- Bộ nhớ trong
    [TheNho] NVARCHAR(50),                        -- Thẻ nhớ
    [DungLuongPin] NVARCHAR(50)                   -- Dung lượng pin
)
