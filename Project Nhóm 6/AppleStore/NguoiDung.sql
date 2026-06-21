CREATE TABLE [dbo].[NguoiDung]
(
    [MaUser] INT NOT NULL PRIMARY KEY,      -- Khóa chính
    [TenUser] NVARCHAR(100) NOT NULL,   -- Tên người dùng
    [Email] NVARCHAR(100) NOT NULL,     -- Email người dùng
    [MatKhau] NVARCHAR(100) NOT NULL    -- Mật khẩu (được mã hóa)
)
